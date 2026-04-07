using ControleGastos.Data;
using ControleGastos.Services;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Adicionar serviços ao container
builder.Services.AddControllers();

// Configurar Entity Framework Core com SQLite
// O banco de dados será criado em: bin/Debug/net8.0/controle_gastos.db
builder.Services.AddDbContext<ControleGastosContext>(options =>
    options.UseSqlite("Data Source=controle_gastos.db")
);

// Registrar serviços de negócio (Dependency Injection)
builder.Services.AddScoped<PessoaService>();
builder.Services.AddScoped<CategoriaService>();
builder.Services.AddScoped<TransacaoService>();

// Configurar CORS para permitir requisições do front-end
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy
            .AllowAnyOrigin()
            .AllowAnyMethod()
            .AllowAnyHeader();
    });
});

var app = builder.Build();

// Configurar o pipeline HTTP
// Swagger removido para evitar problemas de compatibilidade

// Comentado para desenvolvimento local
// app.UseHttpsRedirection();

// CORS deve vir ANTES de Authorization
app.UseCors("AllowFrontend");

app.UseAuthorization();
app.MapControllers();

// Criar banco de dados automaticamente na primeira execução
using (var scope = app.Services.CreateScope())
{
    var dbContext = scope.ServiceProvider.GetRequiredService<ControleGastosContext>();
    dbContext.Database.EnsureCreated();
}

app.Run();
