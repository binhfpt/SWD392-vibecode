using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using OSBackend.DataAccess.Models;
using OSBackend.DataAccess.Repository;
using OSBackend.Presentation.DTO;

namespace OSBackend.BusinessLogic.Service.Sales
{
    public class CartService : ICartService
    {
        private readonly IUnitOfWork _unitOfWork;

        public CartService(IUnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }

        private async Task<Cart> GetOrCreateCartAsync(int userId)
        {
            var cartRepo = _unitOfWork.Repository<Cart>();
            var carts = await cartRepo.FindAsync(c => c.UserId == userId);
            var cart = carts.FirstOrDefault();

            if (cart == null)
            {
                cart = new Cart { UserId = userId, CreatedAt = System.DateTime.UtcNow };
                await cartRepo.AddAsync(cart);
                await _unitOfWork.CompleteAsync();
            }
            return cart;
        }

        private async Task<List<CartItemDTO>> GetCartItemsDTOAsync(int cartId)
        {
            var itemRepo = _unitOfWork.Repository<CartItem>();
            var items = await itemRepo.FindWithIncludesAsync(
                i => i.CartId == cartId,
                i => i.ProductVariant,
                i => i.ProductVariant.Product,
                i => i.ProductVariant.Product.Images
            );

            return items.Select(i => new CartItemDTO
            {
                Id = i.Id,
                CartId = i.CartId,
                VariantId = i.VariantId,
                ProductName = i.ProductVariant.Product.Name,
                VariantName = $"{i.ProductVariant.Color} / {i.ProductVariant.Size}",
                Quantity = i.Quantity,
                UnitPrice = i.ProductVariant.Price,
                ImageUrl = i.ProductVariant.Product.Images.FirstOrDefault(img => img.IsPrimary)?.ImageUrl 
                           ?? i.ProductVariant.Product.Images.FirstOrDefault()?.ImageUrl
            }).ToList();
        }

        public async Task<CartDTO> GetCartByUserIdAsync(int userId)
        {
            var cart = await GetOrCreateCartAsync(userId);
            var items = await GetCartItemsDTOAsync(cart.Id);

            return new CartDTO
            {
                Id = cart.Id,
                UserId = cart.UserId,
                Items = items,
                TotalAmount = items.Sum(i => i.Quantity * i.UnitPrice)
            };
        }

        public async Task<CartDTO> AddItemToCartAsync(int userId, AddToCartRequest request)
        {
            var cart = await GetOrCreateCartAsync(userId);
            var itemRepo = _unitOfWork.Repository<CartItem>();
            
            var existingItems = await itemRepo.FindAsync(i => i.CartId == cart.Id && i.VariantId == request.VariantId);
            var existingItem = existingItems.FirstOrDefault();

            if (existingItem != null)
            {
                existingItem.Quantity += request.Quantity;
                itemRepo.Update(existingItem);
            }
            else
            {
                var newItem = new CartItem
                {
                    CartId = cart.Id,
                    VariantId = request.VariantId,
                    Quantity = request.Quantity,
                    AddedAt = System.DateTime.UtcNow
                };
                await itemRepo.AddAsync(newItem);
            }

            await _unitOfWork.CompleteAsync();
            return await GetCartByUserIdAsync(userId);
        }

        public async Task<CartDTO> UpdateItemQuantityAsync(int userId, int cartItemId, UpdateCartItemRequest request)
        {
            var cart = await GetOrCreateCartAsync(userId);
            var itemRepo = _unitOfWork.Repository<CartItem>();
            var item = await itemRepo.GetByIdAsync(cartItemId);

            if (item != null && item.CartId == cart.Id)
            {
                item.Quantity = request.Quantity;
                itemRepo.Update(item);
                await _unitOfWork.CompleteAsync();
            }

            return await GetCartByUserIdAsync(userId);
        }

        public async Task<CartDTO> RemoveItemFromCartAsync(int userId, int cartItemId)
        {
            var cart = await GetOrCreateCartAsync(userId);
            var itemRepo = _unitOfWork.Repository<CartItem>();
            var item = await itemRepo.GetByIdAsync(cartItemId);

            if (item != null && item.CartId == cart.Id)
            {
                itemRepo.Delete(item);
                await _unitOfWork.CompleteAsync();
            }

            return await GetCartByUserIdAsync(userId);
        }

        public async Task ClearCartAsync(int userId)
        {
            var cart = await GetOrCreateCartAsync(userId);
            var itemRepo = _unitOfWork.Repository<CartItem>();
            var items = await itemRepo.FindAsync(i => i.CartId == cart.Id);
            
            foreach (var item in items)
            {
                itemRepo.Delete(item);
            }
            
            await _unitOfWork.CompleteAsync();
        }
    }
}

