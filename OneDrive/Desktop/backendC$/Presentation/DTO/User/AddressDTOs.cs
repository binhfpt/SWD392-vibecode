using System.ComponentModel.DataAnnotations;

namespace OSBackend.Presentation.DTO.User
{
    public class AddressDTO
    {
        public int Id { get; set; }
        public int UserId { get; set; }
        public string AddressLine { get; set; } = string.Empty;
        public string City { get; set; } = string.Empty;
        public string? State { get; set; }
        public string Country { get; set; } = string.Empty;
        public string? PostalCode { get; set; }
        public bool IsDefault { get; set; }
    }

    public class AddressCreateDTO
    {
        [Required]
        public string AddressLine { get; set; } = string.Empty;
        [Required]
        public string City { get; set; } = string.Empty;
        public string? State { get; set; }
        [Required]
        public string Country { get; set; } = string.Empty;
        public string? PostalCode { get; set; }
        public bool IsDefault { get; set; }
    }
}
