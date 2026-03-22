using System.Collections.Generic;
using System.Threading.Tasks;
using OSBackend.Presentation.DTO;

namespace OSBackend.BusinessLogic.Service.Catalog
{
    public interface IProductService
    {
        Task<IEnumerable<ProductDTO>> GetAllAsync();
        Task<ProductDTO?> GetByIdAsync(int id);
        Task<ProductDTO> CreateAsync(ProductCreateDTO dto);
        Task<bool> UpdateAsync(int id, ProductUpdateDTO dto);
        Task<bool> DeleteAsync(int id);
    }
}

