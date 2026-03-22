using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using OSBackend.DataAccess.Models;
using OSBackend.DataAccess.Repository;
using OSBackend.Presentation.DTO;

namespace OSBackend.BusinessLogic.Service.Content
{
    public class SliderService : ISliderService
    {
        private readonly IUnitOfWork _unitOfWork;

        public SliderService(IUnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }

        public async Task<IEnumerable<SliderDTO>> GetAllAsync()
        {
            var entities = await _unitOfWork.Repository<Slider>().GetAllAsync();
            return entities.Select(e => new SliderDTO
            {
                Id = e.Id,
                Title = e.Title,
                ImageUrl = e.ImageUrl,
                LinkUrl = e.LinkUrl,
                DisplayOrder = e.DisplayOrder,
                IsActive = e.IsActive,
                CreatedAt = e.CreatedAt
            });
        }

        public async Task<SliderDTO?> GetByIdAsync(int id)
        {
            var e = await _unitOfWork.Repository<Slider>().GetByIdAsync(id);
            if (e == null) return null;

            return new SliderDTO
            {
                Id = e.Id,
                Title = e.Title,
                ImageUrl = e.ImageUrl,
                LinkUrl = e.LinkUrl,
                DisplayOrder = e.DisplayOrder,
                IsActive = e.IsActive,
                CreatedAt = e.CreatedAt
            };
        }

        public async Task<SliderDTO> CreateAsync(SliderCreateDTO dto)
        {
            var e = new Slider
            {
                Title = dto.Title,
                ImageUrl = dto.ImageUrl,
                LinkUrl = dto.LinkUrl,
                DisplayOrder = dto.DisplayOrder,
                IsActive = dto.IsActive,
                CreatedAt = System.DateTime.UtcNow
            };

            await _unitOfWork.Repository<Slider>().AddAsync(e);
            await _unitOfWork.CompleteAsync();

            return new SliderDTO
            {
                Id = e.Id,
                Title = e.Title,
                ImageUrl = e.ImageUrl,
                LinkUrl = e.LinkUrl,
                DisplayOrder = e.DisplayOrder,
                IsActive = e.IsActive,
                CreatedAt = e.CreatedAt
            };
        }

        public async Task<bool> UpdateAsync(int id, SliderUpdateDTO dto)
        {
            var e = await _unitOfWork.Repository<Slider>().GetByIdAsync(id);
            if (e == null || e.Id != dto.Id) return false;

            e.Title = dto.Title;
            e.ImageUrl = dto.ImageUrl;
            e.LinkUrl = dto.LinkUrl;
            e.DisplayOrder = dto.DisplayOrder;
            e.IsActive = dto.IsActive;

            _unitOfWork.Repository<Slider>().Update(e);
            return await _unitOfWork.CompleteAsync() > 0;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var e = await _unitOfWork.Repository<Slider>().GetByIdAsync(id);
            if (e == null) return false;

            _unitOfWork.Repository<Slider>().Delete(e);
            return await _unitOfWork.CompleteAsync() > 0;
        }
    }
}

