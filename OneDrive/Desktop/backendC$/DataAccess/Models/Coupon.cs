using System;
using System.ComponentModel.DataAnnotations;

namespace OSBackend.DataAccess.Models
{
    public class Coupon
    {
        [Key]
        public int Id { get; set; }
        
        [Required]
        [MaxLength(50)]
        public string Code { get; set; } = string.Empty;

        [Required]
        public int DiscountPercent { get; set; }

        [Required]
        public DateTime ExpireDate { get; set; }

        public bool IsActive { get; set; } = true;
    }
}
