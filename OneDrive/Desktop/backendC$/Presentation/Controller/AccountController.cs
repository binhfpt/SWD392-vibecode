using System.Security.Claims;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using OSBackend.BusinessLogic.Service.Account;
using OSBackend.Presentation.DTO.User;

namespace OSBackend.Presentation.Controller
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class AccountController : ControllerBase
    {
        private readonly IAddressService _addressService;
        private readonly IWishlistService _wishlistService;

        public AccountController(IAddressService addressService, IWishlistService wishlistService)
        {
            _addressService = addressService;
            _wishlistService = wishlistService;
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

        [HttpGet("addresses")]
        public async Task<IActionResult> GetAddresses()
        {
            var userId = GetUserId();
            var result = await _addressService.GetUserAddressesAsync(userId);
            return Ok(result);
        }

        [HttpPost("addresses")]
        public async Task<IActionResult> AddAddress([FromBody] AddressCreateDTO dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);
            var userId = GetUserId();
            var result = await _addressService.AddAddressAsync(userId, dto);
            return Ok(result);
        }

        [HttpDelete("addresses/{id}")]
        public async Task<IActionResult> DeleteAddress(int id)
        {
            var userId = GetUserId();
            var success = await _addressService.DeleteAddressAsync(userId, id);
            if (!success) return NotFound();
            return NoContent();
        }

        [HttpPut("addresses/{id}/default")]
        public async Task<IActionResult> SetDefaultAddress(int id)
        {
            var userId = GetUserId();
            var success = await _addressService.SetDefaultAddressAsync(userId, id);
            if (!success) return NotFound();
            return NoContent();
        }

        [HttpGet("wishlist")]
        public async Task<IActionResult> GetWishlist()
        {
            var userId = GetUserId();
            var result = await _wishlistService.GetUserWishlistAsync(userId);
            return Ok(result);
        }

        [HttpPost("wishlist/toggle")]
        public async Task<IActionResult> ToggleWishlist([FromBody] WishlistAddRequest request)
        {
            var userId = GetUserId();
            var isAdded = await _wishlistService.ToggleWishlistAsync(userId, request.ProductId);
            
            return Ok(new { ProductId = request.ProductId, IsAdded = isAdded });
        }
    }
}
