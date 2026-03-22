using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using OSBackend.DataAccess.Models;
using OSBackend.DataAccess.Repository;
using OSBackend.Presentation.DTO;

namespace OSBackend.BusinessLogic.Service.Content
{
    public class BannerService : IBannerService
    {
        private readonly IUnitOfWork _unitOfWork;

        public BannerService(IUnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }

        public async Task<IEnumerable<BannerDTO>> GetAllAsync()
        {
            var entities = await _unitOfWork.Repository<Banner>().GetAllAsync();
            return entities.Select(e => new BannerDTO
            {
                Id = e.Id,
                Title = e.Title,
                ImageUrl = e.ImageUrl,
                LinkUrl = e.LinkUrl,
                Position = e.Position,
                StartDate = e.StartDate,
                EndDate = e.EndDate,
                IsActive = e.IsActive
            });
        }

        public async Task<BannerDTO?> GetByIdAsync(int id)
        {
            var e = await _unitOfWork.Repository<Banner>().GetByIdAsync(id);
            if (e == null) return null;

            return new BannerDTO
            {
                Id = e.Id,
                Title = e.Title,
                ImageUrl = e.ImageUrl,
                LinkUrl = e.LinkUrl,
                Position = e.Position,
                StartDate = e.StartDate,
                EndDate = e.EndDate,
                IsActive = e.IsActive
            };
        }

        public async Task<BannerDTO> CreateAsync(BannerCreateDTO dto)
        {
            var e = new Banner
            {
                Title = dto.Title,
                ImageUrl = dto.ImageUrl,
                LinkUrl = dto.LinkUrl,
                Position = dto.Position,
                StartDate = dto.StartDate,
                EndDate = dto.EndDate,
                IsActive = dto.IsActive
            };

            await _unitOfWork.Repository<Banner>().AddAsync(e);
            await _unitOfWork.CompleteAsync();

            return new BannerDTO
            {
                Id = e.Id,
                Title = e.Title,
                ImageUrl = e.ImageUrl,
                LinkUrl = e.LinkUrl,
                Position = e.Position,
                StartDate = e.StartDate,
                EndDate = e.EndDate,
                IsActive = e.IsActive
            };
        }

        public async Task<bool> UpdateAsync(int id, BannerUpdateDTO dto)
        {
            var e = await _unitOfWork.Repository<Banner>().GetByIdAsync(id);
            if (e == null || e.Id != dto.Id) return false;

            e.Title = dto.Title;
            e.ImageUrl = dto.ImageUrl;
            e.LinkUrl = dto.LinkUrl;
            e.Position = dto.Position;
            e.StartDate = dto.StartDate;
            e.EndDate = dto.EndDate;
            e.IsActive = dto.IsActive;

            _unitOfWork.Repository<Banner>().Update(e);
            return await _unitOfWork.CompleteAsync() > 0;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var e = await _unitOfWork.Repository<Banner>().GetByIdAsync(id);
            if (e == null) return false;

            _unitOfWork.Repository<Banner>().Delete(e);
            return await _unitOfWork.CompleteAsync() > 0;
        }
    }
}

