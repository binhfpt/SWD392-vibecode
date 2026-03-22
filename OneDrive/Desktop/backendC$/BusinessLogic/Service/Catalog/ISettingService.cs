using System.Collections.Generic;
using System.Threading.Tasks;
using OSBackend.Presentation.DTO;

namespace OSBackend.BusinessLogic.Service.Catalog
{
    public interface ISettingService
    {
        Task<IEnumerable<SystemSettingDTO>> GetAllSettingsAsync();
        Task<bool> UpdateSettingAsync(int id, SystemSettingUpdateDTO dto);
    }
}
