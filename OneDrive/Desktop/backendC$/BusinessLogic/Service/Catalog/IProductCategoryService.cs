using System.Collections.Generic;
using System.Threading.Tasks;
using OSBackend.Presentation.DTO;

namespace OSBackend.BusinessLogic.Service.Catalog
{
    public interface IProductCategoryService
    {
        Task<IEnumerable<ProductCategoryDTO>> GetAllAsync();
        Task<ProductCategoryDTO?> GetByIdAsync(int id);
        Task<ProductCategoryDTO> CreateAsync(ProductCategoryCreateDTO dto);
        Task<bool> UpdateAsync(int id, ProductCategoryUpdateDTO dto);
        Task<bool> DeleteAsync(int id);
    }
}

