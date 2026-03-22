using System.Collections.Generic;
using System.Threading.Tasks;
using OSBackend.Presentation.DTO;

namespace OSBackend.BusinessLogic.Service.Content
{
    public interface IBannerService
    {
        Task<IEnumerable<BannerDTO>> GetAllAsync();
        Task<BannerDTO?> GetByIdAsync(int id);
        Task<BannerDTO> CreateAsync(BannerCreateDTO dto);
        Task<bool> UpdateAsync(int id, BannerUpdateDTO dto);
        Task<bool> DeleteAsync(int id);
    }
}

