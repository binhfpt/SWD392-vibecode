namespace OSBackend.Presentation.DTO.User
{
    public class WishlistDTO
    {
        public int Id { get; set; }
        public int ProductId { get; set; }
        public string ProductName { get; set; } = string.Empty;
        public decimal ProductPrice { get; set; }
    }

    public class WishlistAddRequest
    {
        public int ProductId { get; set; }
    }
}
