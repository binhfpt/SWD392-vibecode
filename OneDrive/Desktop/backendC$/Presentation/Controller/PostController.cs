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
    public class PostController : ControllerBase
    {
        private readonly IPostService _postService;

        public PostController(IPostService postService)
        {
            _postService = postService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll([FromQuery] int? blogId)
        {
            var result = await _postService.GetAllAsync(blogId, activeOnly: true);
            return Ok(result);
        }

        [Authorize(Roles = "Admin,Marketing")]
        [HttpGet("admin/all")]
        public async Task<IActionResult> GetAllAdmin([FromQuery] int? blogId)
        {
            var result = await _postService.GetAllAsync(blogId, activeOnly: false);
            return Ok(result);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var result = await _postService.GetByIdAsync(id);
            if (result == null) return NotFound();
            return Ok(result);
        }

        [Authorize(Roles = "Admin,Marketing")]
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] PostCreateDTO dto)
        {
            var result = await _postService.CreateAsync(dto);
            return CreatedAtAction(nameof(GetById), new { id = result.Id }, result);
        }

        [Authorize(Roles = "Admin,Marketing")]
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] PostUpdateDTO dto)
        {
            var success = await _postService.UpdateAsync(id, dto);
            if (!success) return NotFound();
            return NoContent();
        }

        [Authorize(Roles = "Admin,Marketing")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var success = await _postService.DeleteAsync(id);
            if (!success) return NotFound();
            return NoContent();
        }
    }
}
