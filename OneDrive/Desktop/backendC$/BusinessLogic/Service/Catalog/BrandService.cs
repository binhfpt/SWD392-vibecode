using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using OSBackend.DataAccess.Models;
using OSBackend.DataAccess.Repository;
using OSBackend.Presentation.DTO;

namespace OSBackend.BusinessLogic.Service.Catalog
{
    public class BrandService : IBrandService
    {
        private readonly IUnitOfWork _unitOfWork;

        public BrandService(IUnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }

        public async Task<IEnumerable<BrandDTO>> GetAllAsync()
        {
            var entities = await _unitOfWork.Repository<Brand>().GetAllAsync();
            return entities.Select(e => new BrandDTO
            {
                Id = e.Id,
                Name = e.Name,
                Description = e.Description,
                ParentCategoryId = e.ParentCategoryId,
                CreatedAt = e.CreatedAt
            });
        }

        public async Task<BrandDTO?> GetByIdAsync(int id)
        {
            var e = await _unitOfWork.Repository<Brand>().GetByIdAsync(id);
            if (e == null) return null;

            return new BrandDTO
            {
                Id = e.Id,
                Name = e.Name,
                Description = e.Description,
                ParentCategoryId = e.ParentCategoryId,
                CreatedAt = e.CreatedAt
            };
        }

        public async Task<BrandDTO> CreateAsync(BrandCreateDTO dto)
        {
            var e = new Brand
            {
                Name = dto.Name,
                Description = dto.Description,
                ParentCategoryId = dto.ParentCategoryId,
                CreatedAt = System.DateTime.UtcNow
            };

            await _unitOfWork.Repository<Brand>().AddAsync(e);
            await _unitOfWork.CompleteAsync();

            return new BrandDTO
            {
                Id = e.Id,
                Name = e.Name,
                Description = e.Description,
                ParentCategoryId = e.ParentCategoryId,
                CreatedAt = e.CreatedAt
            };
        }

        public async Task<bool> UpdateAsync(int id, BrandUpdateDTO dto)
        {
            var e = await _unitOfWork.Repository<Brand>().GetByIdAsync(id);
            if (e == null || e.Id != dto.Id) return false;

            e.Name = dto.Name;
            e.Description = dto.Description;
            e.ParentCategoryId = dto.ParentCategoryId;

            _unitOfWork.Repository<Brand>().Update(e);
            return await _unitOfWork.CompleteAsync() > 0;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var e = await _unitOfWork.Repository<Brand>().GetByIdAsync(id);
            if (e == null) return false;

            _unitOfWork.Repository<Brand>().Delete(e);
            return await _unitOfWork.CompleteAsync() > 0;
        }
    }
}

