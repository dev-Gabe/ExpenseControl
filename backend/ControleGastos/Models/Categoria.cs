namespace ControleGastos.Models
{
    /// <summary>
    /// Representa uma categoria de transação no sistema.
    /// 
    /// Categorias são usadas para classificar e organizar transações.
    /// Cada categoria possui uma finalidade que determina se pode ser usada
    /// para despesas, receitas ou ambas.
    /// </summary>
    public class Categoria
    {
        /// <summary>
        /// Identificador único da categoria.
        /// Gerado automaticamente pelo banco de dados.
        /// </summary>
        public int Id { get; set; }

        /// <summary>
        /// Descrição da categoria.
        /// Campo obrigatório com tamanho máximo de 400 caracteres.
        /// Exemplos: "Alimentação", "Transporte", "Salário", etc.
        /// </summary>
        public string Descricao { get; set; } = string.Empty;

        /// <summary>
        /// Finalidade da categoria.
        /// Define se a categoria pode ser usada para despesas, receitas ou ambas.
        /// Valores válidos: "Despesa", "Receita", "Ambas"
        /// </summary>
        public string Finalidade { get; set; } = string.Empty;

        /// <summary>
        /// Data de criação do registro.
        /// Preenchida automaticamente quando a categoria é criada.
        /// </summary>
        public DateTime DataCriacao { get; set; } = DateTime.UtcNow;

        /// <summary>
        /// Relacionamento com as transações desta categoria.
        /// Uma categoria pode ter zero ou múltiplas transações.
        /// </summary>
        public ICollection<Transacao> Transacoes { get; set; } = new List<Transacao>();
    }
}
