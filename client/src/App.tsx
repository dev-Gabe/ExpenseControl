/**
 * Componente raiz da aplicação.
 * 
 * Responsabilidades:
 * - Configurar tema
 * - Definir rotas
 * - Renderizar layout principal com navegação
 */

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "./contexts/ThemeContext";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import Pessoas from "./pages/Pessoas";
import Categorias from "./pages/Categorias";
import Transacoes from "./pages/Transacoes";
import Relatorios from "./pages/Relatorios";
import { Button } from "@/components/ui/button";
import { BarChart3, Users, Tag, TrendingUp } from "lucide-react";
import { useState } from "react";

/**
 * Componente de navegação lateral.
 */
function Sidebar({ paginaAtiva, setPaginaAtiva }: { paginaAtiva: string; setPaginaAtiva: (page: string) => void }) {
  const itensNav = [
    { id: "pessoas", label: "Pessoas", icon: Users },
    { id: "categorias", label: "Categorias", icon: Tag },
    { id: "transacoes", label: "Transações", icon: TrendingUp },
    { id: "relatorios", label: "Relatórios", icon: BarChart3 },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-white p-6 min-h-screen">
      <div className="mb-8">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <BarChart3 className="w-8 h-8" />
          Controle de Gastos
        </h1>
        <p className="text-sm text-slate-400 mt-1">Gerenciador Residencial</p>
      </div>

      <nav className="space-y-2">
        {itensNav.map((item) => {
          const Icon = item.icon;
          const ativo = paginaAtiva === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setPaginaAtiva(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                ativo
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto pt-6 border-t border-slate-700">
        <p className="text-xs text-slate-500">
          © 2026 - Desenvolvido para Gabriel Francisco Rocha
        </p>
      </div>
    </aside>
  );
}

/**
 * Componente de conteúdo principal.
 */
function MainContent({ paginaAtiva }: { paginaAtiva: string }) {
  return (
    <main className="flex-1 p-8 bg-slate-50 min-h-screen">
      {paginaAtiva === "pessoas" && <Pessoas />}
      {paginaAtiva === "categorias" && <Categorias />}
      {paginaAtiva === "transacoes" && <Transacoes />}
      {paginaAtiva === "relatorios" && <Relatorios />}
    </main>
  );
}

/**
 * Componente principal da aplicação.
 */
function AppContent() {
  const [paginaAtiva, setPaginaAtiva] = useState("pessoas");

  return (
    <div className="flex">
      <Sidebar paginaAtiva={paginaAtiva} setPaginaAtiva={setPaginaAtiva} />
      <MainContent paginaAtiva={paginaAtiva} />
    </div>
  );
}

/**
 * Componente raiz com provedores.
 */
function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <AppContent />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
