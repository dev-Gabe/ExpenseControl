using ControleGastos.DTOs;
using ControleGastos.Services;
using Microsoft.AspNetCore.Mvc;

namespace ControleGastos.Controllers
{
    /// <summary>
    /// Controller responsável pelos endpoints relacionados a Pessoas.
    /// 
    /// Endpoints:
    /// - POST /api/pessoas - Criar nova pessoa
    /// - GET /api/pessoas - Listar todas as pessoas
    /// - GET /api/pessoas/{id} - Obter pessoa por ID
    /// - PUT /api/pessoas/{id} - Atualizar pessoa
    /// - DELETE /api/pessoas/{id} - Deletar pessoa
    /// </summary>
    [ApiController]
    [Route("api/[controller]")]
    public class PessoasController : ControllerBase
    {
        private readonly PessoaService _pessoaService;

        /// <summary>
        /// Construtor que injeta o serviço de Pessoa.
        /// </summary>
        public PessoasController(PessoaService pessoaService)
        {
            _pessoaService = pessoaService;
        }

        /// <summary>
        /// Cria uma nova pessoa no sistema.
        /// 
        /// HTTP: POST /api/pessoas
        /// Body: { "nome": "string", "idade": int }
        /// Response: 201 Created com os dados da pessoa criada
        /// </summary>
        [HttpPost]
        public async Task<ActionResult<PessoaDTO>> CriarPessoa([FromBody] CreatePessoaDTO dto)
        {
            try
            {
                var pessoa = await _pessoaService.CriarPessoaAsync(dto);
                return CreatedAtAction(nameof(ObterPessoa), new { id = pessoa.Id }, pessoa);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { erro = ex.Message });
            }
        }

        /// <summary>
        /// Obtém uma pessoa pelo ID.
        /// 
        /// HTTP: GET /api/pessoas/{id}
        /// Response: 200 OK com os dados da pessoa ou 404 Not Found
        /// </summary>
        [HttpGet("{id}")]
        public async Task<ActionResult<PessoaDTO>> ObterPessoa(int id)
        {
            var pessoa = await _pessoaService.ObterPessoaPorIdAsync(id);
            if (pessoa == null)
                return NotFound(new { erro = $"Pessoa com ID {id} não encontrada." });

            return Ok(pessoa);
        }

        /// <summary>
        /// Lista todas as pessoas cadastradas.
        /// 
        /// HTTP: GET /api/pessoas
        /// Response: 200 OK com lista de pessoas
        /// </summary>
        [HttpGet]
        public async Task<ActionResult<List<PessoaDTO>>> ListarPessoas()
        {
            var pessoas = await _pessoaService.ListarTodasAsPessoasAsync();
            return Ok(pessoas);
        }

        /// <summary>
        /// Atualiza os dados de uma pessoa existente.
        /// 
        /// HTTP: PUT /api/pessoas/{id}
        /// Body: { "nome": "string", "idade": int }
        /// Response: 200 OK com os dados atualizados ou 404 Not Found
        /// </summary>
        [HttpPut("{id}")]
        public async Task<ActionResult<PessoaDTO>> AtualizarPessoa(int id, [FromBody] UpdatePessoaDTO dto)
        {
            try
            {
                var pessoa = await _pessoaService.AtualizarPessoaAsync(id, dto);
                return Ok(pessoa);
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new { erro = ex.Message });
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { erro = ex.Message });
            }
        }

        /// <summary>
        /// Deleta uma pessoa e todas as suas transações associadas.
        /// 
        /// HTTP: DELETE /api/pessoas/{id}
        /// Response: 204 No Content ou 404 Not Found
        /// 
        /// Comportamento:
        /// - Quando uma pessoa é deletada, todas suas transações são removidas em cascata
        /// </summary>
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeletarPessoa(int id)
        {
            try
            {
                await _pessoaService.DeletarPessoaAsync(id);
                return NoContent();
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new { erro = ex.Message });
            }
        }
    }
}
