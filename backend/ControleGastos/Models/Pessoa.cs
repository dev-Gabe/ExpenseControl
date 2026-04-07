namespace ControleGastos.Models
{
    /// <summary>
    /// Representa uma pessoa no sistema de controle de gastos residenciais.
    /// 
    /// Uma pessoa é o agente que realiza transações (despesas ou receitas).
    /// Cada pessoa pode ter múltiplas transações associadas.
    /// </summary>
    public class Pessoa
    {
        /// <summary>
        /// Identificador único da pessoa.
        /// Gerado automaticamente pelo banco de dados.
        /// </summary>
        public int Id { get; set; }

        /// <summary>
        /// Nome da pessoa.
        /// Campo obrigatório com tamanho máximo de 200 caracteres.
        /// </summary>
        public string Nome { get; set; } = string.Empty;

        /// <summary>
        /// Idade da pessoa em anos.
        /// Utilizado para validar restrições de transações (menores de 18 anos).
        /// </summary>
        public int Idade { get; set; }

        /// <summary>
        /// Data de criação do registro.
        /// Preenchida automaticamente quando a pessoa é criada.
        /// </summary>
        public DateTime DataCriacao { get; set; } = DateTime.UtcNow;

        /// <summary>
        /// Relacionamento com as transações desta pessoa.
        /// Uma pessoa pode ter zero ou múltiplas transações.
        /// </summary>
        public ICollection<Transacao> Transacoes { get; set; } = new List<Transacao>();
    }
}
