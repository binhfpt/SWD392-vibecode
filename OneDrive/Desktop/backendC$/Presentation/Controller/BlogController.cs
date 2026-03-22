using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using OSBackend.BusinessLogic.Service.Catalog;
using OSBackend.Presentation.DTO;

namespace OSBackend.Presentation.Controller
{
    [ApiController]
    [Route("api/[controller]")]
    public class BlogController : ControllerBase
    {
        private readonly IBlogService _blogService;

        public BlogController(IBlogService blogService)
        {
            _blogService = blogService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            // Public view only sees active blogs
            var result = await _blogService.GetAllAsync(activeOnly: true);
            return Ok(result);
        }

        [Authorize(Roles = "Admin,Marketing")]
        [HttpGet("admin/all")]
        public async Task<IActionResult> GetAllAdmin()
        {
            var result = await _blogService.GetAllAsync(activeOnly: false);
            return Ok(result);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var result = await _blogService.GetByIdAsync(id);
            if (result == null) return NotFound();
            return Ok(result);
        }

        [Authorize(Roles = "Admin,Marketing")]
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] BlogCreateDTO dto)
        {
            var result = await _blogService.CreateAsync(dto);
            return CreatedAtAction(nameof(GetById), new { id = result.Id }, result);
        }

        [Authorize(Roles = "Admin,Marketing")]
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] BlogUpdateDTO dto)
        {
            var success = await _blogService.UpdateAsync(id, dto);
            if (!success) return NotFound();
            return NoContent();
        }

        [Authorize(Roles = "Admin,Marketing")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var success = await _blogService.DeleteAsync(id);
            if (!success) return NotFound();
            return NoContent();
        }
    }
}
