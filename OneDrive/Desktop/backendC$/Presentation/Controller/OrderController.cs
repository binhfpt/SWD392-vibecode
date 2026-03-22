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
    public class OrderController : ControllerBase
    {
        private readonly IOrderService _orderService;

        public OrderController(IOrderService orderService)
        {
            _orderService = orderService;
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

        [HttpPost("checkout")]
        public async Task<IActionResult> Checkout([FromBody] CheckoutRequest request)
        {
            try 
            {
                var userId = GetUserId();
                Console.WriteLine($"[OrderController] Checkout: UserId={userId}, AddressId={request.AddressId}");
                
                if (userId == 0) return Unauthorized();
                if (!ModelState.IsValid) return BadRequest(ModelState);

                var result = await _orderService.CheckoutAsync(userId, request);
                if (result == null) return BadRequest("Cart is empty or calculation failed.");

                return Ok(result);
            }
            catch (System.Exception ex)
            {
                Console.WriteLine($"[OrderController] ERROR: {ex.Message}");
                Console.WriteLine(ex.StackTrace);
                if (ex.InnerException != null) 
                {
                    Console.WriteLine($"Inner Exception: {ex.InnerException.Message}");
                }
                return StatusCode(500, ex.Message);
            }
        }

        [HttpGet("history")]
        public async Task<IActionResult> GetUserOrders()
        {
            var userId = GetUserId();
            if (userId == 0) return Unauthorized();

            var result = await _orderService.GetUserOrdersAsync(userId);
            return Ok(result);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetOrderById(int id)
        {
            var userId = GetUserId();
            if (userId == 0) return Unauthorized();

            var result = await _orderService.GetOrderByIdAsync(userId, id);
            if (result == null) return NotFound();

            return Ok(result);
        }

        [Authorize(Roles = "Admin")]
        [HttpGet("admin/all")]
        public async Task<IActionResult> GetAllOrdersAdmin()
        {
            var result = await _orderService.GetAllOrdersAsync();
            return Ok(result);
        }

        [Authorize(Roles = "Admin")]
        [HttpPut("admin/{id}/status")]
        public async Task<IActionResult> UpdateOrderStatusAdmin(int id, [FromBody] string status)
        {
            var success = await _orderService.UpdateOrderStatusAsync(id, status);
            if (!success) return NotFound();
            return NoContent();
        }

        [Authorize(Roles = "Admin")]
        [HttpGet("admin/{id}")]
        public async Task<IActionResult> GetOrderByIdAdmin(int id)
        {
            var result = await _orderService.GetOrderByIdAdminAsync(id);
            if (result == null) return NotFound();
            return Ok(result);
        }
    }
}

