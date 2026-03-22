using System.Security.Claims;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using OSBackend.BusinessLogic.Service.Sales;
using OSBackend.Presentation.DTO;

namespace OSBackend.Presentation.Controller
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class CartController : ControllerBase
    {
        private readonly ICartService _cartService;

        public CartController(ICartService cartService)
        {
            _cartService = cartService;
        }

        private int GetUserId()
        {
            var userIdClaim = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (int.TryParse(userIdClaim, out int userId))
            {
                return userId;
            }
            return 0;
        }

        [HttpGet]
        public async Task<IActionResult> GetCart()
        {
            var userId = GetUserId();
            if (userId == 0) return Unauthorized();

            var cart = await _cartService.GetCartByUserIdAsync(userId);
            return Ok(cart);
        }

        [HttpPost("items")]
        public async Task<IActionResult> AddItem([FromBody] AddToCartRequest request)
        {
            try 
            {
                var userId = GetUserId();
                Console.WriteLine($"[CartController] AddItem: UserId={userId}, VariantId={request.VariantId}, Qty={request.Quantity}");
                
                if (userId == 0) return Unauthorized();

                if (request.Quantity <= 0) return BadRequest("Quantity must be greater than 0");

                var cart = await _cartService.AddItemToCartAsync(userId, request);
                return Ok(cart);
            }
            catch (System.Exception ex)
            {
                Console.WriteLine($"[CartController] ERROR: {ex.Message}");
                Console.WriteLine(ex.StackTrace);
                return StatusCode(500, ex.Message);
            }
        }

        [HttpPut("items/{id}")]
        public async Task<IActionResult> UpdateItem(int id, [FromBody] UpdateCartItemRequest request)
        {
            var userId = GetUserId();
            if (userId == 0) return Unauthorized();

            if (request.Quantity <= 0) return BadRequest("Quantity must be greater than 0");

            var cart = await _cartService.UpdateItemQuantityAsync(userId, id, request);
            return Ok(cart);
        }

        [HttpDelete("items/{id}")]
        public async Task<IActionResult> RemoveItem(int id)
        {
            var userId = GetUserId();
            if (userId == 0) return Unauthorized();

            var cart = await _cartService.RemoveItemFromCartAsync(userId, id);
            return Ok(cart);
        }

        [HttpDelete]
        public async Task<IActionResult> ClearCart()
        {
            var userId = GetUserId();
            if (userId == 0) return Unauthorized();

            await _cartService.ClearCartAsync(userId);
            return NoContent();
        }
    }
}

