using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace OSBackend.DataAccess.Models
{
    public class ShippingMethod
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [MaxLength(150)]
        public string Name { get; set; } = string.Empty;

        public virtual ICollection<Order> Orders { get; set; } = new List<Order>();
    }
}
