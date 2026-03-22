using System.Collections.Generic;
using System.Threading.Tasks;
using OSBackend.Presentation.DTO;

namespace OSBackend.BusinessLogic.Service.Sales
{
    public interface IOrderService
    {
        Task<OrderDTO?> CheckoutAsync(int userId, CheckoutRequest request);
        Task<IEnumerable<OrderDTO>> GetUserOrdersAsync(int userId);
        Task<OrderDTO?> GetOrderByIdAsync(int userId, int orderId);
        Task<IEnumerable<OrderDTO>> GetAllOrdersAsync();
        Task<bool> UpdateOrderStatusAsync(int orderId, string status);
        Task<OrderDTO?> GetOrderByIdAdminAsync(int orderId);
    }
}

