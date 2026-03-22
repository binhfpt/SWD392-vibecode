using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using OSBackend.DataAccess.Models;
using OSBackend.DataAccess.Repository;
using OSBackend.Presentation.DTO.User;

namespace OSBackend.BusinessLogic.Service.Account
{
    public class WishlistService : IWishlistService
    {
        private readonly IUnitOfWork _unitOfWork;

        public WishlistService(IUnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }

        public async Task<IEnumerable<WishlistDTO>> GetUserWishlistAsync(int userId)
        {
            var wishlists = await _unitOfWork.Repository<Wishlist>().FindAsync(w => w.UserId == userId);
            var dtos = new List<WishlistDTO>();

            foreach(var w in wishlists)
            {
                var product = await _unitOfWork.Repository<Product>().GetByIdAsync(w.ProductId);
                dtos.Add(new WishlistDTO
                {
                    Id = w.Id,
                    ProductId = w.ProductId,
                    ProductName = product != null ? product.Name : "Unknown",
                    ProductPrice = product != null ? product.BasePrice : 0
                });
            }
            return dtos;
        }

        public async Task<bool> ToggleWishlistAsync(int userId, int productId)
        {
            var existingItems = await _unitOfWork.Repository<Wishlist>().FindAsync(w => w.UserId == userId && w.ProductId == productId);
            var item = existingItems.FirstOrDefault();

            if (item != null)
            {
                _unitOfWork.Repository<Wishlist>().Delete(item);
                await _unitOfWork.CompleteAsync();
                return false; 
            }
            else
            {
                var newWish = new Wishlist
                {
                    UserId = userId,
                    ProductId = productId,
                    CreatedAt = System.DateTime.UtcNow
                };
                await _unitOfWork.Repository<Wishlist>().AddAsync(newWish);
                await _unitOfWork.CompleteAsync();
                return true; 
            }
        }
    }
}
