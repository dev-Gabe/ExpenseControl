import express, { Request, Response } from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const server = createServer(app);

  // URL da API .NET
  const API_URL = process.env.API_URL || "http://localhost:5000";

  // Middleware para fazer proxy das requisições da API
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Proxy para /api/*
  app.all("/api/*", async (req: Request, res: Response) => {
    try {
      const endpoint = req.path;
      const url = `${API_URL}${endpoint}`;

      const options: RequestInit = {
        method: req.method,
        headers: {
          "Content-Type": "application/json",
          ...(req.headers.authorization && {
            authorization: req.headers.authorization,
          }),
        },
      };

      // Adicionar body se não for GET ou HEAD
      if (req.method !== "GET" && req.method !== "HEAD" && req.body) {
        options.body = JSON.stringify(req.body);
      }

      const response = await fetch(url, options);

      // Copiar headers da resposta
      const contentType = response.headers.get("content-type");
      if (contentType) {
        res.set("Content-Type", contentType);
      }

      // Ler o corpo da resposta
      const body = await response.text();

      // Enviar resposta
      res.status(response.status);

      // Tentar parsear como JSON, senão enviar como texto
      try {
        res.json(JSON.parse(body));
      } catch {
        res.send(body);
      }
    } catch (error) {
      console.error("Proxy error:", error);
      res.status(503).json({
        erro: "API indisponível. Verifique se o servidor .NET está rodando.",
      });
    }
  });

  // Serve static files from dist/public in production
  const staticPath =
    process.env.NODE_ENV === "production"
      ? path.resolve(__dirname, "public")
      : path.resolve(__dirname, "..", "dist", "public");

  app.use(express.static(staticPath));

  // Handle client-side routing - serve index.html for all routes
  app.get("*", (_req: Request, res: Response) => {
    res.sendFile(path.join(staticPath, "index.html"));
  });

  const port = process.env.PORT || 3000;

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
    console.log(`API proxy configured to: ${API_URL}`);
  });
}

startServer().catch(console.error);
