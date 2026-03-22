using System;
using System.ComponentModel.DataAnnotations;

namespace OSBackend.DataAccess.Models
{
    public class SystemSetting
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [MaxLength(100)]
        public string Key { get; set; } = string.Empty;

        [Required]
        public string Value { get; set; } = string.Empty;

        [MaxLength(255)]
        public string? Description { get; set; }

        [MaxLength(50)]
        public string? Group { get; set; }

        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    }
}
