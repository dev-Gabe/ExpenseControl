namespace ControleGastos.DTOs
{
    /// <summary>
    /// DTO para criar uma nova categoria.
    /// </summary>
    public class CreateCategoriaDTO
    {
        /// <summary>
        /// Descrição da categoria (máximo 400 caracteres).
        /// </summary>
        public string Descricao { get; set; } = string.Empty;

        /// <summary>
        /// Finalidade da categoria: "Despesa", "Receita" ou "Ambas".
        /// </summary>
        public string Finalidade { get; set; } = string.Empty;
    }

    /// <summary>
    /// DTO para retornar os dados de uma categoria.
    /// </summary>
    public class CategoriaDTO
    {
        /// <summary>
        /// Identificador único da categoria.
        /// </summary>
        public int Id { get; set; }

        /// <summary>
        /// Descrição da categoria.
        /// </summary>
        public string Descricao { get; set; } = string.Empty;

        /// <summary>
        /// Finalidade da categoria.
        /// </summary>
        public string Finalidade { get; set; } = string.Empty;

        /// <summary>
        /// Data de criação do registro.
        /// </summary>
        public DateTime DataCriacao { get; set; }
    }
}
