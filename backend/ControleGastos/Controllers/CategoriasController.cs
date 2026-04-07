using ControleGastos.DTOs;
using ControleGastos.Services;
using Microsoft.AspNetCore.Mvc;

namespace ControleGastos.Controllers
{
    /// <summary>
    /// Controller responsável pelos endpoints relacionados a Categorias.
    /// 
    /// Endpoints:
    /// - POST /api/categorias - Criar nova categoria
    /// - GET /api/categorias - Listar todas as categorias
    /// - GET /api/categorias/{id} - Obter categoria por ID
    /// </summary>
    [ApiController]
    [Route("api/[controller]")]
    public class CategoriasController : ControllerBase
    {
        private readonly CategoriaService _categoriaService;

        /// <summary>
        /// Construtor que injeta o serviço de Categoria.
        /// </summary>
        public CategoriasController(CategoriaService categoriaService)
        {
            _categoriaService = categoriaService;
        }

        /// <summary>
        /// Cria uma nova categoria no sistema.
        /// 
        /// HTTP: POST /api/categorias
        /// Body: { "descricao": "string", "finalidade": "string" }
        /// Response: 201 Created com os dados da categoria criada
        /// 
        /// Finalidades válidas: "Despesa", "Receita", "Ambas"
        /// </summary>
        [HttpPost]
        public async Task<ActionResult<CategoriaDTO>> CriarCategoria([FromBody] CreateCategoriaDTO dto)
        {
            try
            {
                var categoria = await _categoriaService.CriarCategoriaAsync(dto);
                return CreatedAtAction(nameof(ObterCategoria), new { id = categoria.Id }, categoria);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { erro = ex.Message });
            }
        }

        /// <summary>
        /// Obtém uma categoria pelo ID.
        /// 
        /// HTTP: GET /api/categorias/{id}
        /// Response: 200 OK com os dados da categoria ou 404 Not Found
        /// </summary>
        [HttpGet("{id}")]
        public async Task<ActionResult<CategoriaDTO>> ObterCategoria(int id)
        {
            var categoria = await _categoriaService.ObterCategoriaPorIdAsync(id);
            if (categoria == null)
                return NotFound(new { erro = $"Categoria com ID {id} não encontrada." });

            return Ok(categoria);
        }

        /// <summary>
        /// Lista todas as categorias cadastradas.
        /// 
        /// HTTP: GET /api/categorias
        /// Response: 200 OK com lista de categorias
        /// </summary>
        [HttpGet]
        public async Task<ActionResult<List<CategoriaDTO>>> ListarCategorias()
        {
            var categorias = await _categoriaService.ListarTodasAsCategoriesAsync();
            return Ok(categorias);
        }
    }
}
