namespace ControleGastos.DTOs
{
    /// <summary>
    /// DTO (Data Transfer Object) para criar uma nova pessoa.
    /// Contém apenas os dados necessários para a criação.
    /// </summary>
    public class CreatePessoaDTO
    {
        /// <summary>
        /// Nome da pessoa (máximo 200 caracteres).
        /// </summary>
        public string Nome { get; set; } = string.Empty;

        /// <summary>
        /// Idade da pessoa em anos.
        /// </summary>
        public int Idade { get; set; }
    }

    /// <summary>
    /// DTO para atualizar uma pessoa existente.
    /// </summary>
    public class UpdatePessoaDTO
    {
        /// <summary>
        /// Nome atualizado da pessoa.
        /// </summary>
        public string Nome { get; set; } = string.Empty;

        /// <summary>
        /// Idade atualizada da pessoa.
        /// </summary>
        public int Idade { get; set; }
    }

    /// <summary>
    /// DTO para retornar os dados de uma pessoa.
    /// Inclui informações de auditoria como data de criação.
    /// </summary>
    public class PessoaDTO
    {
        /// <summary>
        /// Identificador único da pessoa.
        /// </summary>
        public int Id { get; set; }

        /// <summary>
        /// Nome da pessoa.
        /// </summary>
        public string Nome { get; set; } = string.Empty;

        /// <summary>
        /// Idade da pessoa.
        /// </summary>
        public int Idade { get; set; }

        /// <summary>
        /// Data de criação do registro.
        /// </summary>
        public DateTime DataCriacao { get; set; }
    }
}
