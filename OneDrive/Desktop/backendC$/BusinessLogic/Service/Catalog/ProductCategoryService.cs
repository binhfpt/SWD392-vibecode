using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using OSBackend.DataAccess.Models;
using OSBackend.DataAccess.Repository;
using OSBackend.Presentation.DTO;

namespace OSBackend.BusinessLogic.Service.Catalog
{
    public class ProductCategoryService : IProductCategoryService
    {
        private readonly IUnitOfWork _unitOfWork;

        public ProductCategoryService(IUnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }

        public async Task<IEnumerable<ProductCategoryDTO>> GetAllAsync()
        {
            var entities = await _unitOfWork.Repository<ProductCategory>().GetAllAsync();
            return entities.Select(e => new ProductCategoryDTO
            {
                Id = e.Id,
                Name = e.Name,
                Description = e.Description,
                ParentCategoryId = e.ParentCategoryId,
                CreatedAt = e.CreatedAt
            });
        }

        public async Task<ProductCategoryDTO?> GetByIdAsync(int id)
        {
            var e = await _unitOfWork.Repository<ProductCategory>().GetByIdAsync(id);
            if (e == null) return null;

            return new ProductCategoryDTO
            {
                Id = e.Id,
                Name = e.Name,
                Description = e.Description,
                ParentCategoryId = e.ParentCategoryId,
                CreatedAt = e.CreatedAt
            };
        }

        public async Task<ProductCategoryDTO> CreateAsync(ProductCategoryCreateDTO dto)
        {
            var e = new ProductCategory
            {
                Name = dto.Name,
                Description = dto.Description,
                ParentCategoryId = dto.ParentCategoryId,
                CreatedAt = System.DateTime.UtcNow
            };

            await _unitOfWork.Repository<ProductCategory>().AddAsync(e);
            await _unitOfWork.CompleteAsync();

            return new ProductCategoryDTO
            {
                Id = e.Id,
                Name = e.Name,
                Description = e.Description,
                ParentCategoryId = e.ParentCategoryId,
                CreatedAt = e.CreatedAt
            };
        }

        public async Task<bool> UpdateAsync(int id, ProductCategoryUpdateDTO dto)
        {
            var e = await _unitOfWork.Repository<ProductCategory>().GetByIdAsync(id);
            if (e == null || e.Id != dto.Id) return false;

            e.Name = dto.Name;
            e.Description = dto.Description;
            e.ParentCategoryId = dto.ParentCategoryId;

            _unitOfWork.Repository<ProductCategory>().Update(e);
            return await _unitOfWork.CompleteAsync() > 0;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var e = await _unitOfWork.Repository<ProductCategory>().GetByIdAsync(id);
            if (e == null) return false;

            _unitOfWork.Repository<ProductCategory>().Delete(e);
            return await _unitOfWork.CompleteAsync() > 0;
        }
    }
}

