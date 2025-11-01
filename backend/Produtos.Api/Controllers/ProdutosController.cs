using Microsoft.AspNetCore.Mvc;
using Produtos.Api.DTOs;
using Produtos.Api.Services;

namespace Produtos.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProdutosController : ControllerBase
    {
        private readonly IProdutoServico _service;
        public ProdutosController(IProdutoServico service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<ProdutoDto>>> Get()
        {
            var items = await _service.ObterTodosAsync();
            return Ok(items);
        }

        [HttpGet("{id:guid}")]
        public async Task<ActionResult<ProdutoDto>> GetById(Guid id)
        {
            var item = await _service.ObterPorIdAsync(id);
            if (item == null) return NotFound();
            return Ok(item);
        }

        [HttpPost]
        public async Task<ActionResult<ProdutoDto>> Create([FromBody] CriarProdutoDto dto)
        {
            var created = await _service.CriarAsync(dto);
            return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
        }

        [HttpPut("{id:guid}")]
        public async Task<IActionResult> Update(Guid id, [FromBody] AtualizarProdutoDto dto)
        {
            var ok = await _service.AtualizarAsync(id, dto);
            if (!ok) return NotFound();
            return NoContent();
        }

        [HttpDelete("{id:guid}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            var ok = await _service.ExcluirAsync(id);
            if (!ok) return NotFound();
            return NoContent();
        }
    }
}