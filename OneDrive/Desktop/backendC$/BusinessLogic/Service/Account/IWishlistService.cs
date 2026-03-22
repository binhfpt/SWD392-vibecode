using System.Collections.Generic;
using System.Threading.Tasks;
using OSBackend.Presentation.DTO.User;

namespace OSBackend.BusinessLogic.Service.Account
{
    public interface IWishlistService
    {
        Task<IEnumerable<WishlistDTO>> GetUserWishlistAsync(int userId);
        Task<bool> ToggleWishlistAsync(int userId, int productId);
    }
}
