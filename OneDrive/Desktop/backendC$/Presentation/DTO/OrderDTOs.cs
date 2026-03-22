using System;
using System.Collections.Generic;

namespace OSBackend.Presentation.DTO
{
    public class OrderDetailDTO
    {
        public int Id { get; set; }
        public int VariantId { get; set; }
        public string ProductName { get; set; } = string.Empty;
        public string VariantName { get; set; } = string.Empty;
        public int Quantity { get; set; }
        public decimal UnitPrice { get; set; }
        public string? ImageUrl { get; set; }
    }

    public class OrderDTO
    {
        public int Id { get; set; }
        public int UserId { get; set; }
        public int AddressId { get; set; }
        public int? ShippingMethodId { get; set; }
        public DateTime OrderDate { get; set; }
        public decimal TotalAmount { get; set; }
        public string Status { get; set; } = string.Empty;
        public string PaymentStatus { get; set; } = string.Empty;
        public decimal ShippingFee { get; set; }
        public List<OrderDetailDTO> OrderDetails { get; set; } = new();
    }

    public class CheckoutRequest
    {
        public int AddressId { get; set; }
        public int? ShippingMethodId { get; set; }
    }
}
