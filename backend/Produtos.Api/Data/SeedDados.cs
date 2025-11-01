using Produtos.Api.Models;

namespace Produtos.Api.Data
{
    public static class SeedDados
    {
        public static void Popular(AppDbContext db)
        {
            if (db.Produtos.Any()) return;

            var produtos = new List<Produto>
            {
                new() { Nome = "Arroz 5kg", Descricao = "Arroz branco tipo 1 5kg", Preco = 25.90m, Quantidade = 100 },
                new() { Nome = "Feijão 1kg", Descricao = "Feijão carioca 1kg", Preco = 8.50m, Quantidade = 150 },
                new() { Nome = "Açúcar 1kg", Descricao = "Açúcar refinado 1kg", Preco = 4.99m, Quantidade = 200 },
                new() { Nome = "Sal 1kg", Descricao = "Sal refinado 1kg", Preco = 3.29m, Quantidade = 180 },
                new() { Nome = "Óleo de Soja 900ml", Descricao = "Óleo de soja garrafa 900ml", Preco = 7.99m, Quantidade = 120 },
            };

            foreach (var p in produtos)
            {
                p.Id = Guid.NewGuid();
                p.CriadoEm = DateTime.UtcNow;
            }

            db.Produtos.AddRange(produtos);
            db.SaveChanges();
        }
    }
}