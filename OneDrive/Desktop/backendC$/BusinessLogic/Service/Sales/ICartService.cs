using System.Threading.Tasks;
using OSBackend.Presentation.DTO;

namespace OSBackend.BusinessLogic.Service.Sales
{
    public interface ICartService
    {
        Task<CartDTO> GetCartByUserIdAsync(int userId);
        Task<CartDTO> AddItemToCartAsync(int userId, AddToCartRequest request);
        Task<CartDTO> UpdateItemQuantityAsync(int userId, int cartItemId, UpdateCartItemRequest request);
        Task<CartDTO> RemoveItemFromCartAsync(int userId, int cartItemId);
        Task ClearCartAsync(int userId);
    }
}

