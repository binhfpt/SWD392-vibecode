using System.Security.Claims;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using OSBackend.BusinessLogic.Service.Catalog;
using OSBackend.Presentation.DTO.Catalog;

namespace OSBackend.Presentation.Controller
{
    [ApiController]
    [Route("api/[controller]")]
    public class ReviewController : ControllerBase
    {
        private readonly IReviewService _reviewService;

        public ReviewController(IReviewService reviewService)
        {
            _reviewService = reviewService;
        }

        [HttpGet("product/{productId}")]
        public async Task<IActionResult> GetProductReviews(int productId)
        {
            var result = await _reviewService.GetProductReviewsAsync(productId);
            return Ok(result);
        }

        [Authorize]
        [HttpPost]
        public async Task<IActionResult> AddReview([FromBody] ReviewCreateDTO dto)
        {
            var userIdClaim = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (!int.TryParse(userIdClaim, out int userId)) return Unauthorized();

            if (!ModelState.IsValid) return BadRequest(ModelState);

            var result = await _reviewService.AddReviewAsync(userId, dto);
            return Ok(result);
        }

        [Authorize]
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteReview(int id)
        {
            var userIdClaim = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (!int.TryParse(userIdClaim, out int userId)) return Unauthorized();

            var success = await _reviewService.DeleteReviewAsync(userId, id);
            if (!success) return NotFound("Review not found or unauthorized.");

            return NoContent();
        }

        [Authorize(Roles = "Admin")]
        [HttpGet("admin/all")]
        public async Task<IActionResult> GetAllReviewsAdmin()
        {
            var result = await _reviewService.GetAllReviewsAsync();
            return Ok(result);
        }

        [Authorize(Roles = "Admin")]
        [HttpDelete("admin/{id}")]
        public async Task<IActionResult> DeleteReviewAdmin(int id)
        {
            var success = await _reviewService.AdminDeleteReviewAsync(id);
            if (!success) return NotFound();
            return NoContent();
        }
    }
}
