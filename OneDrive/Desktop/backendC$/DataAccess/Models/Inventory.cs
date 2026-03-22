using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace OSBackend.DataAccess.Models
{
    public class Inventory
    {
        [Key]
        public int Id { get; set; }
        
        [Required]
        public int VariantId { get; set; }

        [Required]
        public int Quantity { get; set; } = 0;

        [Required]
        public int ReservedQuantity { get; set; } = 0;

        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

        [ForeignKey("VariantId")]
        public virtual ProductVariant ProductVariant { get; set; } = null!;
    }
}
