using Microsoft.EntityFrameworkCore;
using Produtos.Api.Models;

namespace Produtos.Api.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Produto> Produtos => Set<Produto>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Produto>().HasKey(p => p.Id);
            modelBuilder.Entity<Produto>().Property(p => p.Id).ValueGeneratedNever();
            modelBuilder.Entity<Produto>().Property(p => p.Nome).IsRequired().HasMaxLength(120);
            modelBuilder.Entity<Produto>().Property(p => p.Preco).HasPrecision(18, 2);
        }
    }
}