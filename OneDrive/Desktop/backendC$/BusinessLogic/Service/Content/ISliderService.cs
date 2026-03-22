using System.Collections.Generic;
using System.Threading.Tasks;
using OSBackend.Presentation.DTO;

namespace OSBackend.BusinessLogic.Service.Content
{
    public interface ISliderService
    {
        Task<IEnumerable<SliderDTO>> GetAllAsync();
        Task<SliderDTO?> GetByIdAsync(int id);
        Task<SliderDTO> CreateAsync(SliderCreateDTO dto);
        Task<bool> UpdateAsync(int id, SliderUpdateDTO dto);
        Task<bool> DeleteAsync(int id);
    }
}

