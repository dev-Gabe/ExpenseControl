namespace ControleGastos.DTOs
{
    /// <summary>
    /// DTO para criar uma nova transação.
    /// </summary>
    public class CreateTransacaoDTO
    {
        /// <summary>
        /// Descrição da transação (máximo 400 caracteres).
        /// </summary>
        public string Descricao { get; set; } = string.Empty;

        /// <summary>
        /// Valor da transação (sempre positivo).
        /// </summary>
        public decimal Valor { get; set; }

        /// <summary>
        /// Tipo da transação: "Despesa" ou "Receita".
        /// </summary>
        public string Tipo { get; set; } = string.Empty;

        /// <summary>
        /// Identificador da pessoa que realiza a transação.
        /// </summary>
        public int PessoaId { get; set; }

        /// <summary>
        /// Identificador da categoria da transação.
        /// </summary>
        public int CategoriaId { get; set; }
    }

    /// <summary>
    /// DTO para retornar os dados de uma transação.
    /// </summary>
    public class TransacaoDTO
    {
        /// <summary>
        /// Identificador único da transação.
        /// </summary>
        public int Id { get; set; }

        /// <summary>
        /// Descrição da transação.
        /// </summary>
        public string Descricao { get; set; } = string.Empty;

        /// <summary>
        /// Valor da transação.
        /// </summary>
        public decimal Valor { get; set; }

        /// <summary>
        /// Tipo da transação.
        /// </summary>
        public string Tipo { get; set; } = string.Empty;

        /// <summary>
        /// Data da transação.
        /// </summary>
        public DateTime Data { get; set; }

        /// <summary>
        /// Identificador da pessoa.
        /// </summary>
        public int PessoaId { get; set; }

        /// <summary>
        /// Identificador da categoria.
        /// </summary>
        public int CategoriaId { get; set; }
    }

    /// <summary>
    /// DTO para retornar o resumo de totais por pessoa.
    /// Inclui receitas, despesas e saldo de cada pessoa.
    /// </summary>
    public class TotalPorPessoaDTO
    {
        /// <summary>
        /// Identificador da pessoa.
        /// </summary>
        public int Id { get; set; }

        /// <summary>
        /// Nome da pessoa.
        /// </summary>
        public string Nome { get; set; } = string.Empty;

        /// <summary>
        /// Total de receitas da pessoa.
        /// </summary>
        public decimal TotalReceitas { get; set; }

        /// <summary>
        /// Total de despesas da pessoa.
        /// </summary>
        public decimal TotalDespesas { get; set; }

        /// <summary>
        /// Saldo da pessoa (receitas - despesas).
        /// </summary>
        public decimal Saldo { get; set; }
    }

    /// <summary>
    /// DTO para retornar o resumo de totais por categoria.
    /// Inclui receitas, despesas e saldo de cada categoria.
    /// </summary>
    public class TotalPorCategoriaDTO
    {
        /// <summary>
        /// Identificador da categoria.
        /// </summary>
        public int Id { get; set; }

        /// <summary>
        /// Descrição da categoria.
        /// </summary>
        public string Descricao { get; set; } = string.Empty;

        /// <summary>
        /// Total de receitas na categoria.
        /// </summary>
        public decimal TotalReceitas { get; set; }

        /// <summary>
        /// Total de despesas na categoria.
        /// </summary>
        public decimal TotalDespesas { get; set; }

        /// <summary>
        /// Saldo da categoria (receitas - despesas).
        /// </summary>
        public decimal Saldo { get; set; }
    }

    /// <summary>
    /// DTO para retornar o resumo geral de totais.
    /// Inclui totais consolidados de todas as pessoas ou categorias.
    /// </summary>
    public class ResumoTotaisDTO
    {
        /// <summary>
        /// Total geral de receitas.
        /// </summary>
        public decimal TotalReceitas { get; set; }

        /// <summary>
        /// Total geral de despesas.
        /// </summary>
        public decimal TotalDespesas { get; set; }

        /// <summary>
        /// Saldo geral (receitas - despesas).
        /// </summary>
        public decimal SaldoLiquido { get; set; }
    }
}
