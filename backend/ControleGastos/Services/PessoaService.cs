using ControleGastos.Data;
using ControleGastos.DTOs;
using ControleGastos.Models;
using Microsoft.EntityFrameworkCore;

namespace ControleGastos.Services
{
    /// <summary>
    /// Serviço responsável pela lógica de negócio relacionada a Pessoas.
    /// 
    /// Responsabilidades:
    /// - Validar dados de entrada
    /// - Executar operações CRUD
    /// - Garantir integridade dos dados
    /// - Deletar transações em cascata quando uma pessoa é removida
    /// </summary>
    public class PessoaService
    {
        private readonly ControleGastosContext _context;

        /// <summary>
        /// Construtor que injeta o contexto do banco de dados.
        /// </summary>
        public PessoaService(ControleGastosContext context)
        {
            _context = context;
        }

        /// <summary>
        /// Cria uma nova pessoa no sistema.
        /// 
        /// Validações:
        /// - Nome não pode ser vazio ou nulo
        /// - Nome não pode exceder 200 caracteres
        /// - Idade deve ser um número válido
        /// </summary>
        public async Task<PessoaDTO> CriarPessoaAsync(CreatePessoaDTO dto)
        {
            // Validar dados de entrada
            if (string.IsNullOrWhiteSpace(dto.Nome))
                throw new ArgumentException("Nome é obrigatório.");

            if (dto.Nome.Length > 200)
                throw new ArgumentException("Nome não pode exceder 200 caracteres.");

            if (dto.Idade < 0)
                throw new ArgumentException("Idade não pode ser negativa.");

            // Criar nova pessoa
            var pessoa = new Pessoa
            {
                Nome = dto.Nome.Trim(),
                Idade = dto.Idade,
                DataCriacao = DateTime.UtcNow
            };

            _context.Pessoas.Add(pessoa);
            await _context.SaveChangesAsync();

            return MapearPessoaParaDTO(pessoa);
        }

        /// <summary>
        /// Obtém uma pessoa pelo ID.
        /// </summary>
        public async Task<PessoaDTO?> ObterPessoaPorIdAsync(int id)
        {
            var pessoa = await _context.Pessoas.FindAsync(id);
            return pessoa != null ? MapearPessoaParaDTO(pessoa) : null;
        }

        /// <summary>
        /// Obtém todas as pessoas cadastradas.
        /// </summary>
        public async Task<List<PessoaDTO>> ListarTodasAsPessoasAsync()
        {
            var pessoas = await _context.Pessoas
                .OrderBy(p => p.Nome)
                .ToListAsync();

            return pessoas.Select(MapearPessoaParaDTO).ToList();
        }

        /// <summary>
        /// Atualiza os dados de uma pessoa existente.
        /// 
        /// Validações:
        /// - Pessoa deve existir
        /// - Nome não pode ser vazio
        /// - Nome não pode exceder 200 caracteres
        /// </summary>
        public async Task<PessoaDTO> AtualizarPessoaAsync(int id, UpdatePessoaDTO dto)
        {
            var pessoa = await _context.Pessoas.FindAsync(id);
            if (pessoa == null)
                throw new KeyNotFoundException($"Pessoa com ID {id} não encontrada.");

            // Validar dados de entrada
            if (string.IsNullOrWhiteSpace(dto.Nome))
                throw new ArgumentException("Nome é obrigatório.");

            if (dto.Nome.Length > 200)
                throw new ArgumentException("Nome não pode exceder 200 caracteres.");

            if (dto.Idade < 0)
                throw new ArgumentException("Idade não pode ser negativa.");

            // Atualizar dados
            pessoa.Nome = dto.Nome.Trim();
            pessoa.Idade = dto.Idade;

            _context.Pessoas.Update(pessoa);
            await _context.SaveChangesAsync();

            return MapearPessoaParaDTO(pessoa);
        }

        /// <summary>
        /// Deleta uma pessoa e todas as suas transações associadas.
        /// 
        /// Comportamento:
        /// - Quando uma pessoa é deletada, todas suas transações são removidas em cascata
        /// - Isso é configurado no DbContext com DeleteBehavior.Cascade
        /// </summary>
        public async Task DeletarPessoaAsync(int id)
        {
            var pessoa = await _context.Pessoas
                .Include(p => p.Transacoes)
                .FirstOrDefaultAsync(p => p.Id == id);

            if (pessoa == null)
                throw new KeyNotFoundException($"Pessoa com ID {id} não encontrada.");

            // O Entity Framework automaticamente deleta as transações em cascata
            _context.Pessoas.Remove(pessoa);
            await _context.SaveChangesAsync();
        }

        /// <summary>
        /// Mapeia uma entidade Pessoa para seu DTO.
        /// Utilizado para converter dados do banco para o formato de resposta da API.
        /// </summary>
        private static PessoaDTO MapearPessoaParaDTO(Pessoa pessoa)
        {
            return new PessoaDTO
            {
                Id = pessoa.Id,
                Nome = pessoa.Nome,
                Idade = pessoa.Idade,
                DataCriacao = pessoa.DataCriacao
            };
        }
    }
}
