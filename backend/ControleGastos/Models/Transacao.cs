namespace ControleGastos.Models
{
    /// <summary>
    /// Representa uma transação financeira no sistema.
    /// 
    /// Uma transação registra um movimento financeiro (despesa ou receita)
    /// associado a uma pessoa e uma categoria.
    /// </summary>
    public class Transacao
    {
        /// <summary>
        /// Identificador único da transação.
        /// Gerado automaticamente pelo banco de dados.
        /// </summary>
        public int Id { get; set; }

        /// <summary>
        /// Descrição da transação.
        /// Campo obrigatório com tamanho máximo de 400 caracteres.
        /// Exemplos: "Compra de alimentos", "Pagamento de conta", etc.
        /// </summary>
        public string Descricao { get; set; } = string.Empty;

        /// <summary>
        /// Valor da transação em unidade monetária.
        /// Sempre positivo. O tipo (despesa/receita) é determinado pelo campo Tipo.
        /// </summary>
        public decimal Valor { get; set; }

        /// <summary>
        /// Tipo da transação.
        /// Valores válidos: "Despesa" ou "Receita"
        /// Determina se o valor será subtraído ou adicionado ao saldo.
        /// </summary>
        public string Tipo { get; set; } = string.Empty;

        /// <summary>
        /// Data da transação.
        /// Preenchida automaticamente com a data/hora atual quando criada.
        /// </summary>
        public DateTime Data { get; set; } = DateTime.UtcNow;

        /// <summary>
        /// Identificador da pessoa associada à transação.
        /// Chave estrangeira para a tabela Pessoas.
        /// </summary>
        public int PessoaId { get; set; }

        /// <summary>
        /// Identificador da categoria associada à transação.
        /// Chave estrangeira para a tabela Categorias.
        /// </summary>
        public int CategoriaId { get; set; }

        /// <summary>
        /// Relacionamento com a pessoa.
        /// Cada transação pertence a exatamente uma pessoa.
        /// </summary>
        public Pessoa? Pessoa { get; set; }

        /// <summary>
        /// Relacionamento com a categoria.
        /// Cada transação pertence a exatamente uma categoria.
        /// </summary>
        public Categoria? Categoria { get; set; }
    }
}
