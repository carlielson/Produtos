using Produtos.Api.DTOs;

namespace Produtos.Api.Services
{
    public interface IProdutoServico
    {
        Task<List<ProdutoDto>> ObterTodosAsync();
        Task<ProdutoDto?> ObterPorIdAsync(Guid id);
        Task<ProdutoDto> CriarAsync(CriarProdutoDto dto);
        Task<bool> AtualizarAsync(Guid id, AtualizarProdutoDto dto);
        Task<bool> ExcluirAsync(Guid id);
    }
}