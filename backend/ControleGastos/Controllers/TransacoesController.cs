using ControleGastos.DTOs;
using ControleGastos.Services;
using Microsoft.AspNetCore.Mvc;

namespace ControleGastos.Controllers
{
    /// <summary>
    /// Controller responsável pelos endpoints relacionados a Transações.
    /// 
    /// Endpoints:
    /// - POST /api/transacoes - Criar nova transação
    /// - GET /api/transacoes - Listar todas as transações
    /// - GET /api/transacoes/{id} - Obter transação por ID
    /// - GET /api/transacoes/totais/por-pessoa - Obter totais por pessoa
    /// - GET /api/transacoes/totais/por-categoria - Obter totais por categoria
    /// </summary>
    [ApiController]
    [Route("api/[controller]")]
    public class TransacoesController : ControllerBase
    {
        private readonly TransacaoService _transacaoService;

        /// <summary>
        /// Construtor que injeta o serviço de Transação.
        /// </summary>
        public TransacoesController(TransacaoService transacaoService)
        {
            _transacaoService = transacaoService;
        }

        /// <summary>
        /// Cria uma nova transação no sistema.
        /// 
        /// HTTP: POST /api/transacoes
        /// Body: { "descricao": "string", "valor": decimal, "tipo": "string", 
        ///         "pessoaId": int, "categoriaId": int }
        /// Response: 201 Created com os dados da transação criada
        /// 
        /// Tipos válidos: "Despesa", "Receita"
        /// 
        /// Validações:
        /// - Menores de 18 anos só podem fazer despesas
        /// - Categoria deve ser compatível com o tipo de transação
        /// </summary>
        [HttpPost]
        public async Task<ActionResult<TransacaoDTO>> CriarTransacao([FromBody] CreateTransacaoDTO dto)
        {
            try
            {
                var transacao = await _transacaoService.CriarTransacaoAsync(dto);
                return CreatedAtAction(nameof(ObterTransacao), new { id = transacao.Id }, transacao);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { erro = ex.Message });
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new { erro = ex.Message });
            }
            catch (InvalidOperationException ex)
            {
                return BadRequest(new { erro = ex.Message });
            }
        }

        /// <summary>
        /// Obtém uma transação pelo ID.
        /// 
        /// HTTP: GET /api/transacoes/{id}
        /// Response: 200 OK com os dados da transação ou 404 Not Found
        /// </summary>
        [HttpGet("{id}")]
        public async Task<ActionResult<TransacaoDTO>> ObterTransacao(int id)
        {
            var transacao = await _transacaoService.ObterTransacaoPorIdAsync(id);
            if (transacao == null)
                return NotFound(new { erro = $"Transação com ID {id} não encontrada." });

            return Ok(transacao);
        }

        /// <summary>
        /// Lista todas as transações cadastradas.
        /// 
        /// HTTP: GET /api/transacoes
        /// Response: 200 OK com lista de transações
        /// </summary>
        [HttpGet]
        public async Task<ActionResult<List<TransacaoDTO>>> ListarTransacoes()
        {
            var transacoes = await _transacaoService.ListarTodasAsTransacoesAsync();
            return Ok(transacoes);
        }

        /// <summary>
        /// Obtém o resumo de totais por pessoa.
        /// 
        /// HTTP: GET /api/transacoes/totais/por-pessoa
        /// Response: 200 OK com:
        /// - Lista de pessoas com seus totais de receitas, despesas e saldo
        /// - Resumo geral consolidado
        /// 
        /// Exemplo de resposta:
        /// {
        ///   "pessoas": [
        ///     { "id": 1, "nome": "João", "totalReceitas": 1000, "totalDespesas": 500, "saldo": 500 }
        ///   ],
        ///   "resumo": { "totalReceitas": 1000, "totalDespesas": 500, "saldoLiquido": 500 }
        /// }
        /// </summary>
        [HttpGet("totais/por-pessoa")]
        public async Task<ActionResult<object>> ObterTotaisPorPessoa()
        {
            var (pessoas, resumo) = await _transacaoService.ObterTotaisPorPessoaAsync();
            return Ok(new { pessoas, resumo });
        }

        /// <summary>
        /// Obtém o resumo de totais por categoria.
        /// 
        /// HTTP: GET /api/transacoes/totais/por-categoria
        /// Response: 200 OK com:
        /// - Lista de categorias com seus totais de receitas, despesas e saldo
        /// - Resumo geral consolidado
        /// 
        /// Exemplo de resposta:
        /// {
        ///   "categorias": [
        ///     { "id": 1, "descricao": "Alimentação", "totalReceitas": 0, "totalDespesas": 500, "saldo": -500 }
        ///   ],
        ///   "resumo": { "totalReceitas": 0, "totalDespesas": 500, "saldoLiquido": -500 }
        /// }
        /// </summary>
        [HttpGet("totais/por-categoria")]
        public async Task<ActionResult<object>> ObterTotaisPorCategoria()
        {
            var (categorias, resumo) = await _transacaoService.ObterTotaisPorCategoriaAsync();
            return Ok(new { categorias, resumo });
        }
    }
}
