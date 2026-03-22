using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using OSBackend.DataAccess.Models;
using OSBackend.DataAccess.Repository;
using OSBackend.Presentation.DTO;

namespace OSBackend.BusinessLogic.Service.Catalog
{
    public class ProductService : IProductService
    {
        private readonly IUnitOfWork _unitOfWork;

        public ProductService(IUnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }

        public async Task<IEnumerable<ProductDTO>> GetAllAsync()
        {
            var products = await _unitOfWork.Repository<Product>().GetAllAsync();
            var dtos = new List<ProductDTO>();
            
            foreach (var p in products)
            {
                var dto = await MapToDTO(p);
                dtos.Add(dto);
            }
            return dtos;
        }

        public async Task<ProductDTO?> GetByIdAsync(int id)
        {
            var p = await _unitOfWork.Repository<Product>().GetByIdAsync(id);
            if (p == null) return null;
            return await MapToDTO(p);
        }

        public async Task<ProductDTO> CreateAsync(ProductCreateDTO dto)
        {
            var p = new Product
            {
                CategoryId = dto.CategoryId,
                BrandId = dto.BrandId,
                Name = dto.Name,
                Description = dto.Description,
                BasePrice = dto.BasePrice,
                IsActive = dto.IsActive,
                CreatedAt = System.DateTime.UtcNow
            };

            await _unitOfWork.Repository<Product>().AddAsync(p);
            await _unitOfWork.CompleteAsync();

            // Add Variants
            if (dto.Variants != null && dto.Variants.Any())
            {
                foreach (var vDto in dto.Variants)
                {
                    var v = new ProductVariant
                    {
                        ProductId = p.Id,
                        Sku = vDto.Sku ?? $"SKU-{System.Guid.NewGuid().ToString().Substring(0,8)}",
                        Color = vDto.Color,
                        Size = vDto.Size,
                        Price = vDto.Price > 0 ? vDto.Price : p.BasePrice,
                        CreatedAt = System.DateTime.UtcNow
                    };
                    await _unitOfWork.Repository<ProductVariant>().AddAsync(v);
                }
            }

            // Add Images
            if (dto.Images != null && dto.Images.Any())
            {
                foreach (var iDto in dto.Images)
                {
                    var img = new ProductImage
                    {
                        ProductId = p.Id,
                        ImageUrl = iDto.ImageUrl,
                        IsPrimary = iDto.IsPrimary
                    };
                    await _unitOfWork.Repository<ProductImage>().AddAsync(img);
                }
            }
            await _unitOfWork.CompleteAsync();

            return await MapToDTO(p);
        }

        public async Task<bool> UpdateAsync(int id, ProductUpdateDTO dto)
        {
            var p = await _unitOfWork.Repository<Product>().GetByIdAsync(id);
            if (p == null || p.Id != dto.Id) return false;

            p.CategoryId = dto.CategoryId;
            p.BrandId = dto.BrandId;
            p.Name = dto.Name;
            p.Description = dto.Description;
            p.BasePrice = dto.BasePrice;
            p.IsActive = dto.IsActive;
            p.UpdatedAt = System.DateTime.UtcNow;

            _unitOfWork.Repository<Product>().Update(p);

            // Sync Variants (Simple way: Delete old, add new)
            var oldVariants = await _unitOfWork.Repository<ProductVariant>().FindAsync(v => v.ProductId == id);
            foreach (var ov in oldVariants) _unitOfWork.Repository<ProductVariant>().Delete(ov);
            
            if (dto.Variants != null)
            {
                foreach (var vDto in dto.Variants)
                {
                    await _unitOfWork.Repository<ProductVariant>().AddAsync(new ProductVariant
                    {
                        ProductId = p.Id,
                        Sku = vDto.Sku ?? $"SKU-{System.Guid.NewGuid().ToString().Substring(0,8)}",
                        Color = vDto.Color,
                        Size = vDto.Size,
                        Price = vDto.Price > 0 ? vDto.Price : p.BasePrice,
                        CreatedAt = System.DateTime.UtcNow
                    });
                }
            }

            // Sync Images
            var oldImages = await _unitOfWork.Repository<ProductImage>().FindAsync(i => i.ProductId == id);
            foreach (var oi in oldImages) _unitOfWork.Repository<ProductImage>().Delete(oi);

            if (dto.Images != null)
            {
                foreach (var iDto in dto.Images)
                {
                    await _unitOfWork.Repository<ProductImage>().AddAsync(new ProductImage
                    {
                        ProductId = p.Id,
                        ImageUrl = iDto.ImageUrl,
                        IsPrimary = iDto.IsPrimary
                    });
                }
            }

            return await _unitOfWork.CompleteAsync() > 0;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var p = await _unitOfWork.Repository<Product>().GetByIdAsync(id);
            if (p == null) return false;

            var variants = await _unitOfWork.Repository<ProductVariant>().FindAsync(v => v.ProductId == id);
            foreach(var v in variants) _unitOfWork.Repository<ProductVariant>().Delete(v);

            var images = await _unitOfWork.Repository<ProductImage>().FindAsync(i => i.ProductId == id);
            foreach(var img in images) _unitOfWork.Repository<ProductImage>().Delete(img);

            _unitOfWork.Repository<Product>().Delete(p);
            return await _unitOfWork.CompleteAsync() > 0;
        }

        private async Task<ProductDTO> MapToDTO(Product p)
        {
            var variants = await _unitOfWork.Repository<ProductVariant>().FindAsync(v => v.ProductId == p.Id);
            var images = await _unitOfWork.Repository<ProductImage>().FindAsync(i => i.ProductId == p.Id);
            
            // Explicitly load Brand and Category if not already loaded
            var brand = p.BrandId.HasValue ? await _unitOfWork.Repository<Brand>().GetByIdAsync(p.BrandId.Value) : null;
            var category = p.CategoryId != 0 ? await _unitOfWork.Repository<ProductCategory>().GetByIdAsync(p.CategoryId) : null;

            return new ProductDTO
            {
                Id = p.Id,
                CategoryId = p.CategoryId,
                CategoryName = category?.Name,
                BrandId = p.BrandId,
                BrandName = brand?.Name,
                Name = p.Name,
                Description = p.Description,
                BasePrice = p.BasePrice,
                IsActive = p.IsActive,
                CreatedAt = p.CreatedAt,
                Variants = variants.Select(v => new ProductVariantDTO
                {
                    Id = v.Id,
                    ProductId = v.ProductId,
                    Sku = v.Sku,
                    Color = v.Color,
                    Size = v.Size,
                    Price = v.Price
                }).ToList(),
                Images = images.Select(i => new ProductImageDTO
                {
                    Id = i.Id,
                    ProductId = i.ProductId,
                    ImageUrl = i.ImageUrl,
                    IsPrimary = i.IsPrimary
                }).ToList()
            };
        }
    }
}

