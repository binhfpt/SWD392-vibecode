using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using OSBackend.DataAccess.Models;
using OSBackend.DataAccess.Repository;
using OSBackend.Presentation.DTO;

namespace OSBackend.BusinessLogic.Service.Catalog
{
    public class SettingService : ISettingService
    {
        private readonly IUnitOfWork _unitOfWork;

        public SettingService(IUnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }

        public async Task<IEnumerable<SystemSettingDTO>> GetAllSettingsAsync()
        {
            var settings = await _unitOfWork.Repository<SystemSetting>().GetAllAsync();
            return settings.Select(s => new SystemSettingDTO
            {
                Id = s.Id,
                Key = s.Key,
                Value = s.Value,
                Description = s.Description,
                Group = s.Group,
                UpdatedAt = s.UpdatedAt
            });
        }

        public async Task<bool> UpdateSettingAsync(int id, SystemSettingUpdateDTO dto)
        {
            var s = await _unitOfWork.Repository<SystemSetting>().GetByIdAsync(id);
            if (s == null || s.Id != id) return false;

            s.Value = dto.Value;
            s.UpdatedAt = System.DateTime.UtcNow;

            _unitOfWork.Repository<SystemSetting>().Update(s);
            return await _unitOfWork.CompleteAsync() > 0;
        }
    }
}
