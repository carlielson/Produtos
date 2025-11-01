using Produtos.Api.Models;

namespace Produtos.Api.Repositories
{
    public interface IProdutoRepositorio
    {
        Task<List<Produto>> ObterTodosAsync();
        Task<Produto?> ObterPorIdAsync(Guid id);
        Task<Produto> AdicionarAsync(Produto produto);
        Task<bool> AtualizarAsync(Produto produto);
        Task<bool> ExcluirAsync(Guid id);
    }
}