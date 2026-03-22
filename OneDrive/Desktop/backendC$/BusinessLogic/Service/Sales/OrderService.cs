using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using OSBackend.DataAccess.Models;
using OSBackend.DataAccess.Repository;
using OSBackend.Presentation.DTO;

namespace OSBackend.BusinessLogic.Service.Sales
{
    public class OrderService : IOrderService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly ICartService _cartService;

        public OrderService(IUnitOfWork unitOfWork, ICartService cartService)
        {
            _unitOfWork = unitOfWork;
            _cartService = cartService;
        }

        public async Task<OrderDTO?> CheckoutAsync(int userId, CheckoutRequest request)
        {
            var cart = await _cartService.GetCartByUserIdAsync(userId);
            if (cart.Items == null || !cart.Items.Any()) return null;

            var address = await _unitOfWork.Repository<Address>().GetByIdAsync(request.AddressId);
            if (address == null) throw new System.Exception($"Address with ID {request.AddressId} not found.");

            decimal totalAmount = 0;
            var orderDetails = new List<OrderDetail>();

            foreach (var item in cart.Items)
            {
                var variant = await _unitOfWork.Repository<ProductVariant>().GetByIdAsync(item.VariantId);
                decimal price = variant != null ? variant.Price : 0;
                totalAmount += price * item.Quantity;

                orderDetails.Add(new OrderDetail
                {
                    VariantId = item.VariantId,
                    Quantity = item.Quantity,
                    UnitPrice = price
                });
            }

            var order = new Order
            {
                UserId = userId,
                AddressId = request.AddressId,
                ShippingMethodId = request.ShippingMethodId,
                TotalAmount = totalAmount,
                Status = "Pending",
                PaymentStatus = "Pending",
                ShippingFee = 0,
                OrderDate = System.DateTime.UtcNow,
                OrderDetails = orderDetails
            };

            await _unitOfWork.Repository<Order>().AddAsync(order);
            await _unitOfWork.CompleteAsync();

            await _cartService.ClearCartAsync(userId);

            return await GetOrderByIdAsync(userId, order.Id);
        }

        public async Task<IEnumerable<OrderDTO>> GetUserOrdersAsync(int userId)
        {
            var orders = await _unitOfWork.Repository<Order>().FindAsync(o => o.UserId == userId);
            var dtos = new List<OrderDTO>();
            foreach (var o in orders)
            {
                var dto = await MapToDTO(o);
                dtos.Add(dto);
            }
            return dtos;
        }

        public async Task<OrderDTO?> GetOrderByIdAsync(int userId, int orderId)
        {
            var order = await _unitOfWork.Repository<Order>().GetByIdAsync(orderId);
            if (order == null || order.UserId != userId) return null;
            return await MapToDTO(order);
        }

        public async Task<IEnumerable<OrderDTO>> GetAllOrdersAsync()
        {
            var orders = await _unitOfWork.Repository<Order>().GetAllAsync();
            var dtos = new List<OrderDTO>();
            foreach (var o in orders)
            {
                var dto = await MapToDTO(o);
                dtos.Add(dto);
            }
            return dtos;
        }

        public async Task<bool> UpdateOrderStatusAsync(int orderId, string status)
        {
            var order = await _unitOfWork.Repository<Order>().GetByIdAsync(orderId);
            if (order == null) return false;

            order.Status = status;
            _unitOfWork.Repository<Order>().Update(order);
            await _unitOfWork.CompleteAsync();
            return true;
        }

        public async Task<OrderDTO?> GetOrderByIdAdminAsync(int orderId)
        {
            var order = await _unitOfWork.Repository<Order>().GetByIdAsync(orderId);
            if (order == null) return null;
            return await MapToDTO(order);
        }

        private async Task<OrderDTO> MapToDTO(Order o)
        {
            var detailRepo = _unitOfWork.Repository<OrderDetail>();
            var details = await detailRepo.FindWithIncludesAsync(
                d => d.OrderId == o.Id,
                d => d.ProductVariant,
                d => d.ProductVariant.Product,
                d => d.ProductVariant.Product.Images
            );

            return new OrderDTO
            {
                Id = o.Id,
                UserId = o.UserId,
                AddressId = o.AddressId,
                ShippingMethodId = o.ShippingMethodId,
                OrderDate = o.OrderDate,
                TotalAmount = o.TotalAmount,
                Status = o.Status,
                PaymentStatus = o.PaymentStatus,
                ShippingFee = o.ShippingFee,
                OrderDetails = details.Select(d => new OrderDetailDTO
                {
                    Id = d.Id,
                    VariantId = d.VariantId,
                    ProductName = d.ProductVariant.Product.Name,
                    VariantName = $"{d.ProductVariant.Color} / {d.ProductVariant.Size}",
                    Quantity = d.Quantity,
                    UnitPrice = d.UnitPrice,
                    ImageUrl = d.ProductVariant.Product.Images.FirstOrDefault(img => img.IsPrimary)?.ImageUrl 
                               ?? d.ProductVariant.Product.Images.FirstOrDefault()?.ImageUrl
                }).ToList()
            };
        }
    }
}

