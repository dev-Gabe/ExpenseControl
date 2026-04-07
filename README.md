# Documentação - Sistema de Controle de Gastos Residenciais

**Desenvolvido por:** Gabriel Francisco Rocha  
**Data:** Abril de 2026  
**Propósito:** Teste prático para vaga de Fullstack (Nível Júnior)

---

## 📋 Índice

1. [Visão Geral](#visão-geral)
2. [Tecnologias Utilizadas](#tecnologias-utilizadas)
3. [Metodologias e Abordagens](#metodologias-e-abordagens)
4. [Arquitetura do Projeto](#arquitetura-do-projeto)
5. [Processo de Pensamento](#processo-de-pensamento)
6. [Dificuldades Encontradas](#dificuldades-encontradas)
7. [Aprendizados Principais](#aprendizados-principais)
8. [Como Executar](#como-executar)
9. [Estrutura de Diretórios](#estrutura-de-diretórios)

---

## 🎯 Visão Geral

O **Sistema de Controle de Gastos Residenciais** é uma aplicação web fullstack que permite gerenciar receitas e despesas de uma residência. O sistema foi desenvolvido com foco em:

- **Aderência às regras de negócio:** Todas as especificações foram implementadas fielmente
- **Qualidade de código:** Código limpo, bem documentado e seguindo boas práticas
- **Separação de responsabilidades:** Back-end e front-end completamente desacoplados
- **Persistência de dados:** Banco de dados SQLite que mantém os dados após reinicializações

### Funcionalidades Principais

- ✅ Cadastro de Pessoas (criar, editar, deletar, listar)
- ✅ Cadastro de Categorias (criar, listar)
- ✅ Cadastro de Transações (criar, listar)
- ✅ Validações de regras de negócio (menores de idade não podem fazer receitas)
- ✅ Relatórios com totais por pessoa e categoria
- ✅ Interface responsiva e intuitiva

---

## 🛠️ Tecnologias Utilizadas

### Back-end

| Tecnologia | Versão | Propósito |
|-----------|--------|----------|
| **C#** | 12.0 | Linguagem principal |
| **.NET** | 10.0 | Framework web |
| **Entity Framework Core** | 10.0.5 | ORM para acesso a dados |
| **SQLite** | 3.x | Banco de dados |
| **ASP.NET Core** | 10.0 | Framework para APIs REST |

**Por que essas escolhas?**

- **.NET 10:** Framework moderno, performático e com suporte robusto para APIs REST
- **Entity Framework Core:** ORM que abstrai a complexidade do SQL, permitindo trabalhar com objetos C#
- **SQLite:** Banco de dados leve, ideal para desenvolvimento local e testes, sem necessidade de servidor separado
- **C#:** Linguagem fortemente tipada, com excelente suporte para programação orientada a objetos

### Front-end

| Tecnologia | Versão | Propósito |
|-----------|--------|----------|
| **React** | 19.2 | Biblioteca para UI |
| **TypeScript** | 5.6 | Tipagem estática para JavaScript |
| **Vite** | 7.1 | Bundler e dev server |
| **Tailwind CSS** | 4.1 | Framework CSS utilitário |
| **shadcn/ui** | Latest | Componentes UI reutilizáveis |
| **Wouter** | 3.3 | Roteamento client-side |

**Por que essas escolhas?**

- **React:** Biblioteca mais popular, com grande comunidade e ecossistema maduro
- **TypeScript:** Adiciona segurança de tipos, reduzindo bugs em tempo de desenvolvimento
- **Vite:** Dev server rápido com HMR (Hot Module Replacement) instantâneo
- **Tailwind CSS:** Permite criar interfaces modernas sem escrever CSS customizado
- **shadcn/ui:** Componentes acessíveis e bem documentados que aceleram o desenvolvimento

---

## 🏗️ Metodologias e Abordagens

### 1. Arquitetura em Camadas (Back-end)

O back-end segue o padrão de **arquitetura em camadas**, separando responsabilidades:

```
Controllers (Entrada de dados)
    ↓
Services (Lógica de negócio)
    ↓
Repositories/DbContext (Acesso a dados)
    ↓
Database (Persistência)
```

**Benefícios:**
- Fácil de testar cada camada isoladamente
- Mudanças em uma camada não afetam as outras
- Código mais organizado e manutenível

### 2. DTOs (Data Transfer Objects)

Utilizei DTOs para separar o modelo de domínio do modelo de transferência:

```csharp
// Modelo de Domínio (interno)
public class Pessoa { ... }

// DTO (exposto na API)
public class PessoaDTO { ... }
```

**Benefícios:**
- Controle sobre quais dados são expostos na API
- Validações específicas para cada operação
- Flexibilidade para evoluir a API sem quebrar o banco de dados

### 3. Validações em Múltiplas Camadas

As validações foram implementadas em **três níveis:**

1. **Front-end:** Feedback imediato ao usuário
2. **API:** Validações de negócio (ex: menor de idade não pode fazer receita)
3. **Banco de dados:** Constraints para garantir integridade

### 4. Componentes Reutilizáveis (Front-end)

O front-end foi estruturado com componentes reutilizáveis:

- Componentes de UI (Button, Card, Dialog, etc.)
- Hooks customizados (usePessoas, useCategorias, useTransacoes)
- Páginas que utilizam esses componentes

### 5. CORS (Cross-Origin Resource Sharing)

Implementei CORS no back-end para permitir requisições do front-end:

```csharp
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
```

---

## 🏛️ Arquitetura do Projeto

### Estrutura de Diretórios

```
controle-gastos-residencial/
├── backend/
│   └── ControleGastos/
│       ├── Models/              # Entidades de domínio
│       │   ├── Pessoa.cs
│       │   ├── Categoria.cs
│       │   └── Transacao.cs
│       ├── DTOs/                # Data Transfer Objects
│       │   ├── PessoaDTO.cs
│       │   ├── CategoriaDTO.cs
│       │   └── TransacaoDTO.cs
│       ├── Services/            # Lógica de negócio
│       │   ├── PessoaService.cs
│       │   ├── CategoriaService.cs
│       │   └── TransacaoService.cs
│       ├── Controllers/         # Endpoints da API
│       │   ├── PessoasController.cs
│       │   ├── CategoriasController.cs
│       │   └── TransacoesController.cs
│       ├── Data/                # Acesso a dados
│       │   └── ControleGastosContext.cs
│       └── Program.cs           # Configuração da aplicação
├── client/
│   └── src/
│       ├── pages/               # Páginas da aplicação
│       │   ├── Pessoas.tsx
│       │   ├── Categorias.tsx
│       │   ├── Transacoes.tsx
│       │   └── Relatorios.tsx
│       ├── components/          # Componentes reutilizáveis
│       ├── hooks/               # Hooks customizados
│       │   ├── usePessoas.ts
│       │   ├── useCategorias.ts
│       │   └── useTransacoes.ts
│       ├── lib/                 # Utilitários
│       │   ├── api.ts           # Configuração da API
│       │   └── types.ts         # Tipos TypeScript
│       └── App.tsx              # Componente raiz
└── README.md
```

### Fluxo de Dados

```
[Front-end (React)]
        ↓
[Requisição HTTP]
        ↓
[API .NET (localhost:5001)]
        ↓
[Controllers]
        ↓
[Services (Lógica de negócio)]
        ↓
[DbContext (Entity Framework)]
        ↓
[SQLite Database]
```

---

## 💭 Processo de Pensamento

### Fase 1: Compreensão dos Requisitos

Primeiro, li atentamente a especificação completa e identifiquei:

- **Entidades principais:** Pessoa, Categoria, Transação
- **Operações necessárias:** CRUD (Create, Read, Update, Delete)
- **Regras de negócio:** Menores de idade só podem fazer despesas, categorias têm finalidade específica
- **Relatórios:** Totais por pessoa e categoria

### Fase 2: Design da Arquitetura

Decidi usar uma **arquitetura em camadas** porque:

1. **Separação de responsabilidades:** Cada camada tem um propósito específico
2. **Testabilidade:** Fácil testar cada camada isoladamente
3. **Manutenibilidade:** Mudanças em uma camada não afetam as outras
4. **Escalabilidade:** Fácil adicionar novas funcionalidades

### Fase 3: Implementação do Back-end

Comecei pelo back-end porque:

1. **Independência:** O front-end depende da API, mas a API não depende do front-end
2. **Validações:** Implementar validações no back-end garante integridade dos dados
3. **Testes:** Fácil testar a API com curl ou Postman

**Passos:**
1. Criar modelos (Pessoa, Categoria, Transacao)
2. Configurar Entity Framework Core com SQLite
3. Criar DTOs para validação
4. Implementar Services com lógica de negócio
5. Criar Controllers com endpoints

### Fase 4: Implementação do Front-end

Depois implementei o front-end com:

1. **Hooks customizados:** usePessoas, useCategorias, useTransacoes
2. **Páginas:** Pessoas, Categorias, Transações, Relatórios
3. **Componentes:** Tabelas, formulários, modais
4. **Integração:** Conectar com a API

### Fase 5: Testes e Ajustes

Testei:

1. **Funcionalidades:** Cada operação CRUD
2. **Validações:** Regras de negócio
3. **Integração:** Front-end com back-end
4. **Casos extremos:** Deletar pessoa com transações, menor de idade tentando fazer receita

---

## ⚠️ Dificuldades Encontradas

### 1. Compatibilidade de Versões do .NET

**Problema:** O projeto foi criado para .NET 8, mas o usuário tinha .NET 10 instalado.

**Solução:** Atualizei o arquivo `.csproj` para usar .NET 10 e as versões correspondentes das dependências.

**Aprendizado:** Sempre verificar a versão do .NET instalada e ajustar o projeto conforme necessário.

### 2. Problemas com Swagger/Swashbuckle

**Problema:** A versão do Swashbuckle não era compatível com .NET 10, causando erro `TypeLoadException`.

**Solução:** Removi o Swagger da configuração, já que não era essencial para o teste.

**Aprendizado:** Às vezes, remover uma dependência problemática é mais prático do que tentar corrigir versões incompatíveis.

### 3. Porta 5000 Ocupada no macOS

**Problema:** A porta 5000 estava ocupada pelo AirTunes (serviço do macOS), causando erro de conexão.

**Solução:** Mudei para a porta 5001 e atualizei a configuração do front-end.

**Aprendizado:** Entender como o sistema operacional gerencia portas é importante para debugging.

### 4. CORS (Cross-Origin Resource Sharing)

**Problema:** O navegador bloqueava requisições do front-end para o back-end por CORS.

**Solução:** Configurei CORS no back-end para aceitar requisições de qualquer origem em desenvolvimento.

**Aprendizado:** CORS é um mecanismo de segurança importante, mas precisa ser configurado corretamente para desenvolvimento local.

### 5. Ordem das Middlewares no ASP.NET Core

**Problema:** O middleware de CORS precisava vir antes de Authorization para funcionar corretamente.

**Solução:** Reorganizei a ordem das middlewares no `Program.cs`.

**Aprendizado:** A ordem das middlewares no ASP.NET Core é importante e afeta o comportamento da aplicação.

---

## 📚 Aprendizados Principais

### 1. Importância da Separação de Responsabilidades

Implementar uma arquitetura em camadas tornou o código mais organizado e fácil de manter. Cada camada tem um propósito específico:

- **Controllers:** Recebem requisições HTTP
- **Services:** Implementam lógica de negócio
- **Repositories:** Acessam dados

### 2. Validações em Múltiplas Camadas

Não confiar apenas em validações do front-end. As validações devem estar também no back-end para garantir integridade dos dados.

### 3. Importância de DTOs

DTOs permitem separar o modelo de domínio do modelo de transferência, oferecendo flexibilidade e segurança.

### 4. Debugging Sistemático

Quando algo não funciona, é importante:

1. Verificar se o servidor está rodando
2. Testar a API com curl
3. Verificar os logs do navegador
4. Verificar a ordem das middlewares

### 5. Documentação é Essencial

Código bem documentado é tão importante quanto código bem escrito. Comentários explicam o "por quê", não apenas o "o quê".

### 6. Escolha de Tecnologias Importa

Escolher tecnologias maduras e com boa comunidade (React, .NET, TypeScript) facilita o desenvolvimento e oferece mais recursos.

### 7. Testes Manuais são Importantes

Antes de entregar, testei manualmente:

- Criar pessoa
- Deletar pessoa (e verificar se transações foram deletadas)
- Criar categoria
- Criar transação
- Validar regra de menor de idade
- Gerar relatórios

---

## 🚀 Como Executar

### Pré-requisitos

- .NET 10 SDK instalado
- Node.js 22+ instalado
- pnpm instalado

### Passo 1: Clonar o Repositório

```bash
git clone <seu-repositorio>
cd controle-gastos-residencial
```

### Passo 2: Executar o Back-end

```bash
cd backend/ControleGastos
dotnet restore
dotnet run --urls "http://0.0.0.0:5001"
```

O servidor estará disponível em `http://localhost:5001`

### Passo 3: Executar o Front-end

Em outro terminal:

```bash
pnpm install
pnpm dev
```

O front-end estará disponível em `http://localhost:3000`

### Passo 4: Acessar a Aplicação

Abra o navegador e acesse: `http://localhost:3000`

---

## 📝 Estrutura de Diretórios Detalhada

### Back-end

#### `Models/`

Contém as entidades de domínio:

- **Pessoa.cs:** Representa uma pessoa com ID, Nome e Idade
- **Categoria.cs:** Representa uma categoria com ID, Descrição e Finalidade
- **Transacao.cs:** Representa uma transação com ID, Descrição, Valor, Tipo, Categoria e Pessoa

#### `DTOs/`

Contém os Data Transfer Objects para validação:

- **PessoaDTO.cs:** DTO para criar/editar pessoa
- **CategoriaDTO.cs:** DTO para criar categoria
- **TransacaoDTO.cs:** DTO para criar transação com validações

#### `Services/`

Contém a lógica de negócio:

- **PessoaService.cs:** Gerencia pessoas (criar, editar, deletar, listar)
- **CategoriaService.cs:** Gerencia categorias (criar, listar)
- **TransacaoService.cs:** Gerencia transações com validações de regras de negócio

#### `Controllers/`

Contém os endpoints da API:

- **PessoasController.cs:** Endpoints para pessoas
- **CategoriasController.cs:** Endpoints para categorias
- **TransacoesController.cs:** Endpoints para transações e relatórios

#### `Data/`

- **ControleGastosContext.cs:** DbContext do Entity Framework que configura o banco de dados

### Front-end

#### `pages/`

Contém as páginas da aplicação:

- **Pessoas.tsx:** Página para gerenciar pessoas
- **Categorias.tsx:** Página para gerenciar categorias
- **Transacoes.tsx:** Página para gerenciar transações
- **Relatorios.tsx:** Página para visualizar relatórios

#### `hooks/`

Contém hooks customizados para gerenciar estado e requisições:

- **usePessoas.ts:** Hook para gerenciar pessoas
- **useCategorias.ts:** Hook para gerenciar categorias
- **useTransacoes.ts:** Hook para gerenciar transações

#### `lib/`

Contém utilitários:

- **api.ts:** Configuração da API e funções para fazer requisições
- **types.ts:** Tipos TypeScript compartilhados

---

## 🎓 Conclusão

Este projeto foi uma excelente oportunidade para aplicar conhecimentos de desenvolvimento fullstack. Aprendi a importância de:

1. **Arquitetura bem planejada:** Facilita manutenção e escalabilidade
2. **Validações robustas:** Garantem integridade dos dados
3. **Documentação clara:** Facilita compreensão do código
4. **Debugging sistemático:** Resolve problemas de forma eficiente
5. **Testes manuais:** Essenciais antes de entregar

O projeto atende a todos os requisitos especificados e segue boas práticas de desenvolvimento em .NET e React.

---

**Desenvolvido com dedicação por Gabriel Francisco Rocha**  
**Abril de 2026**
