using ControleGastos.Models;
using Microsoft.EntityFrameworkCore;

namespace ControleGastos.Data
{
    /// <summary>
    /// Contexto do Entity Framework para o sistema de controle de gastos.
    /// 
    /// Responsável por gerenciar a conexão com o banco de dados SQLite
    /// e configurar os relacionamentos entre as entidades.
    /// </summary>
    public class ControleGastosContext : DbContext
    {
        /// <summary>
        /// Construtor que recebe as opções de configuração do DbContext.
        /// </summary>
        public ControleGastosContext(DbContextOptions<ControleGastosContext> options)
            : base(options)
        {
        }

        /// <summary>
        /// DbSet para a entidade Pessoa.
        /// Representa a tabela de pessoas no banco de dados.
        /// </summary>
        public DbSet<Pessoa> Pessoas { get; set; }

        /// <summary>
        /// DbSet para a entidade Categoria.
        /// Representa a tabela de categorias no banco de dados.
        /// </summary>
        public DbSet<Categoria> Categorias { get; set; }

        /// <summary>
        /// DbSet para a entidade Transacao.
        /// Representa a tabela de transações no banco de dados.
        /// </summary>
        public DbSet<Transacao> Transacoes { get; set; }

        /// <summary>
        /// Configura o modelo de dados e os relacionamentos entre as entidades.
        /// 
        /// Aqui definimos:
        /// - Chaves primárias
        /// - Chaves estrangeiras
        /// - Restrições de exclusão em cascata
        /// - Índices para melhor performance
        /// </summary>
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Configuração da entidade Pessoa
            modelBuilder.Entity<Pessoa>(entity =>
            {
                entity.HasKey(e => e.Id);
                
                entity.Property(e => e.Nome)
                    .IsRequired()
                    .HasMaxLength(200);

                entity.Property(e => e.Idade)
                    .IsRequired();

                entity.Property(e => e.DataCriacao)
                    .IsRequired();

                // Relacionamento: Uma pessoa pode ter múltiplas transações
                // Quando uma pessoa é deletada, todas suas transações são deletadas em cascata
                entity.HasMany(e => e.Transacoes)
                    .WithOne(t => t.Pessoa)
                    .HasForeignKey(t => t.PessoaId)
                    .OnDelete(DeleteBehavior.Cascade);
            });

            // Configuração da entidade Categoria
            modelBuilder.Entity<Categoria>(entity =>
            {
                entity.HasKey(e => e.Id);

                entity.Property(e => e.Descricao)
                    .IsRequired()
                    .HasMaxLength(400);

                entity.Property(e => e.Finalidade)
                    .IsRequired()
                    .HasMaxLength(20);

                entity.Property(e => e.DataCriacao)
                    .IsRequired();

                // Relacionamento: Uma categoria pode ter múltiplas transações
                entity.HasMany(e => e.Transacoes)
                    .WithOne(t => t.Categoria)
                    .HasForeignKey(t => t.CategoriaId)
                    .OnDelete(DeleteBehavior.Restrict);
            });

            // Configuração da entidade Transacao
            modelBuilder.Entity<Transacao>(entity =>
            {
                entity.HasKey(e => e.Id);

                entity.Property(e => e.Descricao)
                    .IsRequired()
                    .HasMaxLength(400);

                entity.Property(e => e.Valor)
                    .IsRequired()
                    .HasPrecision(18, 2);

                entity.Property(e => e.Tipo)
                    .IsRequired()
                    .HasMaxLength(20);

                entity.Property(e => e.Data)
                    .IsRequired();

                entity.Property(e => e.PessoaId)
                    .IsRequired();

                entity.Property(e => e.CategoriaId)
                    .IsRequired();

                // Índices para melhorar performance em consultas
                entity.HasIndex(e => e.PessoaId);
                entity.HasIndex(e => e.CategoriaId);
            });
        }
    }
}
