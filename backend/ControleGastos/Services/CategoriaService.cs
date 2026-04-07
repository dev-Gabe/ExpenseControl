using ControleGastos.Data;
using ControleGastos.DTOs;
using ControleGastos.Models;
using Microsoft.EntityFrameworkCore;

namespace ControleGastos.Services
{
    /// <summary>
    /// Serviço responsável pela lógica de negócio relacionada a Categorias.
    /// 
    /// Responsabilidades:
    /// - Validar dados de entrada
    /// - Validar finalidade da categoria
    /// - Executar operações CRUD
    /// - Garantir integridade dos dados
    /// </summary>
    public class CategoriaService
    {
        private readonly ControleGastosContext _context;

        // Constantes para as finalidades válidas
        private const string FINALIDADE_DESPESA = "Despesa";
        private const string FINALIDADE_RECEITA = "Receita";
        private const string FINALIDADE_AMBAS = "Ambas";

        /// <summary>
        /// Construtor que injeta o contexto do banco de dados.
        /// </summary>
        public CategoriaService(ControleGastosContext context)
        {
            _context = context;
        }

        /// <summary>
        /// Cria uma nova categoria no sistema.
        /// 
        /// Validações:
        /// - Descrição não pode ser vazia
        /// - Descrição não pode exceder 400 caracteres
        /// - Finalidade deve ser "Despesa", "Receita" ou "Ambas"
        /// </summary>
        public async Task<CategoriaDTO> CriarCategoriaAsync(CreateCategoriaDTO dto)
        {
            // Validar dados de entrada
            if (string.IsNullOrWhiteSpace(dto.Descricao))
                throw new ArgumentException("Descrição é obrigatória.");

            if (dto.Descricao.Length > 400)
                throw new ArgumentException("Descrição não pode exceder 400 caracteres.");

            if (!ValidarFinalidade(dto.Finalidade))
                throw new ArgumentException("Finalidade deve ser 'Despesa', 'Receita' ou 'Ambas'.");

            // Criar nova categoria
            var categoria = new Categoria
            {
                Descricao = dto.Descricao.Trim(),
                Finalidade = dto.Finalidade,
                DataCriacao = DateTime.UtcNow
            };

            _context.Categorias.Add(categoria);
            await _context.SaveChangesAsync();

            return MapearCategoriaParaDTO(categoria);
        }

        /// <summary>
        /// Obtém uma categoria pelo ID.
        /// </summary>
        public async Task<CategoriaDTO?> ObterCategoriaPorIdAsync(int id)
        {
            var categoria = await _context.Categorias.FindAsync(id);
            return categoria != null ? MapearCategoriaParaDTO(categoria) : null;
        }

        /// <summary>
        /// Obtém todas as categorias cadastradas.
        /// </summary>
        public async Task<List<CategoriaDTO>> ListarTodasAsCategoriesAsync()
        {
            var categorias = await _context.Categorias
                .OrderBy(c => c.Descricao)
                .ToListAsync();

            return categorias.Select(MapearCategoriaParaDTO).ToList();
        }

        /// <summary>
        /// Valida se a finalidade informada é válida.
        /// </summary>
        private static bool ValidarFinalidade(string finalidade)
        {
            return finalidade == FINALIDADE_DESPESA ||
                   finalidade == FINALIDADE_RECEITA ||
                   finalidade == FINALIDADE_AMBAS;
        }

        /// <summary>
        /// Mapeia uma entidade Categoria para seu DTO.
        /// </summary>
        private static CategoriaDTO MapearCategoriaParaDTO(Categoria categoria)
        {
            return new CategoriaDTO
            {
                Id = categoria.Id,
                Descricao = categoria.Descricao,
                Finalidade = categoria.Finalidade,
                DataCriacao = categoria.DataCriacao
            };
        }
    }
}
