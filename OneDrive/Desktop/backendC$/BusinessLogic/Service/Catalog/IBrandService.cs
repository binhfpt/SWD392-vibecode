using System.Collections.Generic;
using System.Threading.Tasks;
using OSBackend.Presentation.DTO;

namespace OSBackend.BusinessLogic.Service.Catalog
{
    public interface IBrandService
    {
        Task<IEnumerable<BrandDTO>> GetAllAsync();
        Task<BrandDTO?> GetByIdAsync(int id);
        Task<BrandDTO> CreateAsync(BrandCreateDTO dto);
        Task<bool> UpdateAsync(int id, BrandUpdateDTO dto);
        Task<bool> DeleteAsync(int id);
    }
}

