using System.ComponentModel.DataAnnotations;

namespace OSBackend.Presentation.DTO.Auth
{
    public class RegisterDto
    {
        [Required]
        [MaxLength(150)]
        public string Name { get; set; } = string.Empty;

        [Required]
        [EmailAddress]
        [MaxLength(255)]
        public string Email { get; set; } = string.Empty;

        [Required]
        [MinLength(6)]
        public string Password { get; set; } = string.Empty;
        
        [MaxLength(20)]
        public string? Phone { get; set; }
    }
}
