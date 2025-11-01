using Microsoft.EntityFrameworkCore;
using Produtos.Api.Data;
using Produtos.Api.Models;

namespace Produtos.Api.Repositories
{
    public class ProdutoRepositorio : IProdutoRepositorio
    {
        private readonly AppDbContext _db;
        public ProdutoRepositorio(AppDbContext db)
        {
            _db = db;
        }

        public async Task<List<Produto>> ObterTodosAsync()
        {
            return await _db.Produtos.AsNoTracking().OrderBy(p => p.Nome).ToListAsync();
        }

        public async Task<Produto?> ObterPorIdAsync(Guid id)
        {
            return await _db.Produtos.AsNoTracking().FirstOrDefaultAsync(p => p.Id == id);
        }

        public async Task<Produto> AdicionarAsync(Produto produto)
        {
            _db.Produtos.Add(produto);
            await _db.SaveChangesAsync();
            return produto;
        }

        public async Task<bool> AtualizarAsync(Produto produto)
        {
            var exists = await _db.Produtos.AnyAsync(p => p.Id == produto.Id);
            if (!exists) return false;
            _db.Produtos.Update(produto);
            await _db.SaveChangesAsync();
            return true;
        }

        public async Task<bool> ExcluirAsync(Guid id)
        {
            var entity = await _db.Produtos.FindAsync(id);
            if (entity == null) return false;
            _db.Produtos.Remove(entity);
            await _db.SaveChangesAsync();
            return true;
        }
    }
}