using Produtos.Api.DTOs;
using Produtos.Api.Models;
using Produtos.Api.Repositories;

namespace Produtos.Api.Services
{
    public class ProdutoServico : IProdutoServico
    {
        private readonly IProdutoRepositorio _repo;
        public ProdutoServico(IProdutoRepositorio repo)
        {
            _repo = repo;
        }

        public async Task<List<ProdutoDto>> ObterTodosAsync()
        {
            var lista = await _repo.ObterTodosAsync();
            return lista.Select(MapToDto).ToList();
        }

        public async Task<ProdutoDto?> ObterPorIdAsync(Guid id)
        {
            var produto = await _repo.ObterPorIdAsync(id);
            return produto == null ? null : MapToDto(produto);
        }

        public async Task<ProdutoDto> CriarAsync(CriarProdutoDto dto)
        {
            var produto = new Produto
            {
                Id = Guid.NewGuid(),
                Nome = dto.Nome,
                Descricao = dto.Descricao,
                Preco = dto.Preco,
                Quantidade = dto.Quantidade,
                CriadoEm = DateTime.UtcNow
            };
            var saved = await _repo.AdicionarAsync(produto);
            return MapToDto(saved);
        }

        public async Task<bool> AtualizarAsync(Guid id, AtualizarProdutoDto dto)
        {
            var existe = await _repo.ObterPorIdAsync(id);
            if (existe == null) return false;
            existe.Nome = dto.Nome;
            existe.Descricao = dto.Descricao;
            existe.Preco = dto.Preco;
            existe.Quantidade = dto.Quantidade;
            return await _repo.AtualizarAsync(existe);
        }

        public Task<bool> ExcluirAsync(Guid id) => _repo.ExcluirAsync(id);

        private static ProdutoDto MapToDto(Produto p) => new ProdutoDto
        {
            Id = p.Id,
            Nome = p.Nome,
            Descricao = p.Descricao,
            Preco = p.Preco,
            Quantidade = p.Quantidade,
            CriadoEm = p.CriadoEm
        };
    }
}