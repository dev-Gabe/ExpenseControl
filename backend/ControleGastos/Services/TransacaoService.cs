using ControleGastos.Data;
using ControleGastos.DTOs;
using ControleGastos.Models;
using Microsoft.EntityFrameworkCore;

namespace ControleGastos.Services
{
    /// <summary>
    /// Serviço responsável pela lógica de negócio relacionada a Transações.
    /// 
    /// Responsabilidades:
    /// - Validar dados de entrada
    /// - Validar regras de negócio (menores de idade, compatibilidade de categorias)
    /// - Executar operações CRUD
    /// - Calcular totais por pessoa e categoria
    /// </summary>
    public class TransacaoService
    {
        private readonly ControleGastosContext _context;

        // Constantes para tipos de transação
        private const string TIPO_DESPESA = "Despesa";
        private const string TIPO_RECEITA = "Receita";

        // Constante para maioridade
        private const int IDADE_MINIMA_RECEITA = 18;

        /// <summary>
        /// Construtor que injeta o contexto do banco de dados.
        /// </summary>
        public TransacaoService(ControleGastosContext context)
        {
            _context = context;
        }

        /// <summary>
        /// Cria uma nova transação no sistema.
        /// 
        /// Validações:
        /// - Descrição não pode ser vazia
        /// - Descrição não pode exceder 400 caracteres
        /// - Valor deve ser positivo
        /// - Tipo deve ser "Despesa" ou "Receita"
        /// - Pessoa deve existir
        /// - Categoria deve existir
        /// - Categoria deve ser compatível com o tipo de transação
        /// - Menores de 18 anos só podem fazer despesas
        /// </summary>
        public async Task<TransacaoDTO> CriarTransacaoAsync(CreateTransacaoDTO dto)
        {
            // Validar dados básicos
            if (string.IsNullOrWhiteSpace(dto.Descricao))
                throw new ArgumentException("Descrição é obrigatória.");

            if (dto.Descricao.Length > 400)
                throw new ArgumentException("Descrição não pode exceder 400 caracteres.");

            if (dto.Valor <= 0)
                throw new ArgumentException("Valor deve ser positivo.");

            if (dto.Tipo != TIPO_DESPESA && dto.Tipo != TIPO_RECEITA)
                throw new ArgumentException("Tipo deve ser 'Despesa' ou 'Receita'.");

            // Validar existência da pessoa
            var pessoa = await _context.Pessoas.FindAsync(dto.PessoaId);
            if (pessoa == null)
                throw new KeyNotFoundException($"Pessoa com ID {dto.PessoaId} não encontrada.");

            // Validar existência da categoria
            var categoria = await _context.Categorias.FindAsync(dto.CategoriaId);
            if (categoria == null)
                throw new KeyNotFoundException($"Categoria com ID {dto.CategoriaId} não encontrada.");

            // REGRA DE NEGÓCIO: Menores de 18 anos só podem fazer despesas
            if (pessoa.Idade < IDADE_MINIMA_RECEITA && dto.Tipo == TIPO_RECEITA)
                throw new InvalidOperationException(
                    $"Menores de 18 anos não podem registrar receitas. " +
                    $"Pessoa tem {pessoa.Idade} anos.");

            // REGRA DE NEGÓCIO: Validar compatibilidade entre tipo de transação e finalidade da categoria
            if (!ValidarCompatibilidadeCategoria(dto.Tipo, categoria.Finalidade))
                throw new InvalidOperationException(
                    $"A categoria '{categoria.Descricao}' com finalidade '{categoria.Finalidade}' " +
                    $"não é compatível com o tipo de transação '{dto.Tipo}'.");

            // Criar nova transação
            var transacao = new Transacao
            {
                Descricao = dto.Descricao.Trim(),
                Valor = dto.Valor,
                Tipo = dto.Tipo,
                Data = DateTime.UtcNow,
                PessoaId = dto.PessoaId,
                CategoriaId = dto.CategoriaId
            };

            _context.Transacoes.Add(transacao);
            await _context.SaveChangesAsync();

            return MapearTransacaoParaDTO(transacao);
        }

        /// <summary>
        /// Obtém uma transação pelo ID.
        /// </summary>
        public async Task<TransacaoDTO?> ObterTransacaoPorIdAsync(int id)
        {
            var transacao = await _context.Transacoes.FindAsync(id);
            return transacao != null ? MapearTransacaoParaDTO(transacao) : null;
        }

        /// <summary>
        /// Obtém todas as transações cadastradas.
        /// </summary>
        public async Task<List<TransacaoDTO>> ListarTodasAsTransacoesAsync()
        {
            var transacoes = await _context.Transacoes
                .OrderByDescending(t => t.Data)
                .ToListAsync();

            return transacoes.Select(MapearTransacaoParaDTO).ToList();
        }

        /// <summary>
        /// Obtém o resumo de totais por pessoa.
        /// 
        /// Retorna para cada pessoa:
        /// - Total de receitas
        /// - Total de despesas
        /// - Saldo (receitas - despesas)
        /// 
        /// E ao final, o total geral consolidado.
        /// </summary>
        public async Task<(List<TotalPorPessoaDTO> Pessoas, ResumoTotaisDTO Resumo)> 
            ObterTotaisPorPessoaAsync()
        {
            var pessoas = await _context.Pessoas
                .Include(p => p.Transacoes)
                .OrderBy(p => p.Nome)
                .ToListAsync();

            var totaisPorPessoa = new List<TotalPorPessoaDTO>();
            decimal totalReceitas = 0;
            decimal totalDespesas = 0;

            foreach (var pessoa in pessoas)
            {
                var receitas = pessoa.Transacoes
                    .Where(t => t.Tipo == TIPO_RECEITA)
                    .Sum(t => t.Valor);

                var despesas = pessoa.Transacoes
                    .Where(t => t.Tipo == TIPO_DESPESA)
                    .Sum(t => t.Valor);

                var saldo = receitas - despesas;

                totaisPorPessoa.Add(new TotalPorPessoaDTO
                {
                    Id = pessoa.Id,
                    Nome = pessoa.Nome,
                    TotalReceitas = receitas,
                    TotalDespesas = despesas,
                    Saldo = saldo
                });

                totalReceitas += receitas;
                totalDespesas += despesas;
            }

            var resumo = new ResumoTotaisDTO
            {
                TotalReceitas = totalReceitas,
                TotalDespesas = totalDespesas,
                SaldoLiquido = totalReceitas - totalDespesas
            };

            return (totaisPorPessoa, resumo);
        }

        /// <summary>
        /// Obtém o resumo de totais por categoria.
        /// 
        /// Retorna para cada categoria:
        /// - Total de receitas
        /// - Total de despesas
        /// - Saldo (receitas - despesas)
        /// 
        /// E ao final, o total geral consolidado.
        /// </summary>
        public async Task<(List<TotalPorCategoriaDTO> Categorias, ResumoTotaisDTO Resumo)> 
            ObterTotaisPorCategoriaAsync()
        {
            var categorias = await _context.Categorias
                .Include(c => c.Transacoes)
                .OrderBy(c => c.Descricao)
                .ToListAsync();

            var totaisPorCategoria = new List<TotalPorCategoriaDTO>();
            decimal totalReceitas = 0;
            decimal totalDespesas = 0;

            foreach (var categoria in categorias)
            {
                var receitas = categoria.Transacoes
                    .Where(t => t.Tipo == TIPO_RECEITA)
                    .Sum(t => t.Valor);

                var despesas = categoria.Transacoes
                    .Where(t => t.Tipo == TIPO_DESPESA)
                    .Sum(t => t.Valor);

                var saldo = receitas - despesas;

                totaisPorCategoria.Add(new TotalPorCategoriaDTO
                {
                    Id = categoria.Id,
                    Descricao = categoria.Descricao,
                    TotalReceitas = receitas,
                    TotalDespesas = despesas,
                    Saldo = saldo
                });

                totalReceitas += receitas;
                totalDespesas += despesas;
            }

            var resumo = new ResumoTotaisDTO
            {
                TotalReceitas = totalReceitas,
                TotalDespesas = totalDespesas,
                SaldoLiquido = totalReceitas - totalDespesas
            };

            return (totaisPorCategoria, resumo);
        }

        /// <summary>
        /// Valida se a categoria é compatível com o tipo de transação.
        /// 
        /// Lógica:
        /// - Se tipo é "Despesa": categoria deve ser "Despesa" ou "Ambas"
        /// - Se tipo é "Receita": categoria deve ser "Receita" ou "Ambas"
        /// </summary>
        private static bool ValidarCompatibilidadeCategoria(string tipo, string finalidade)
        {
            if (tipo == TIPO_DESPESA)
                return finalidade == "Despesa" || finalidade == "Ambas";

            if (tipo == TIPO_RECEITA)
                return finalidade == "Receita" || finalidade == "Ambas";

            return false;
        }

        /// <summary>
        /// Mapeia uma entidade Transacao para seu DTO.
        /// </summary>
        private static TransacaoDTO MapearTransacaoParaDTO(Transacao transacao)
        {
            return new TransacaoDTO
            {
                Id = transacao.Id,
                Descricao = transacao.Descricao,
                Valor = transacao.Valor,
                Tipo = transacao.Tipo,
                Data = transacao.Data,
                PessoaId = transacao.PessoaId,
                CategoriaId = transacao.CategoriaId
            };
        }
    }
}
