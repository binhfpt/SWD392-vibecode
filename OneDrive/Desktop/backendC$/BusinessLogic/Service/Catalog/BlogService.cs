using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using OSBackend.DataAccess.Models;
using OSBackend.DataAccess.Repository;
using OSBackend.Presentation.DTO;

namespace OSBackend.BusinessLogic.Service.Catalog
{
    public class BlogService : IBlogService
    {
        private readonly IUnitOfWork _unitOfWork;

        public BlogService(IUnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }

        public async Task<IEnumerable<BlogDTO>> GetAllAsync(bool activeOnly = false)
        {
            var blogs = activeOnly 
                ? await _unitOfWork.Repository<Blog>().FindAsync(b => b.IsActive)
                : await _unitOfWork.Repository<Blog>().GetAllAsync();
            
            var dtos = new List<BlogDTO>();
            foreach (var b in blogs)
            {
                var postCount = (await _unitOfWork.Repository<Post>().FindAsync(p => p.BlogId == b.Id)).Count();
                dtos.Add(new BlogDTO
                {
                    Id = b.Id,
                    Title = b.Title,
                    IsActive = b.IsActive,
                    CreatedAt = b.CreatedAt,
                    PostCount = postCount
                });
            }
            return dtos;
        }

        public async Task<BlogDTO?> GetByIdAsync(int id)
        {
            var b = await _unitOfWork.Repository<Blog>().GetByIdAsync(id);
            if (b == null) return null;
            
            var postCount = (await _unitOfWork.Repository<Post>().FindAsync(p => p.BlogId == b.Id)).Count();
            return new BlogDTO
            {
                Id = b.Id,
                Title = b.Title,
                IsActive = b.IsActive,
                CreatedAt = b.CreatedAt,
                PostCount = postCount
            };
        }

        public async Task<BlogDTO> CreateAsync(BlogCreateDTO dto)
        {
            var b = new Blog
            {
                Title = dto.Title,
                IsActive = dto.IsActive,
                CreatedAt = System.DateTime.UtcNow
            };
            await _unitOfWork.Repository<Blog>().AddAsync(b);
            await _unitOfWork.CompleteAsync();
            return new BlogDTO { Id = b.Id, Title = b.Title, IsActive = b.IsActive, CreatedAt = b.CreatedAt };
        }

        public async Task<bool> UpdateAsync(int id, BlogUpdateDTO dto)
        {
            var b = await _unitOfWork.Repository<Blog>().GetByIdAsync(id);
            if (b == null || b.Id != id) return false;

            b.Title = dto.Title;
            b.IsActive = dto.IsActive;
            _unitOfWork.Repository<Blog>().Update(b);
            return await _unitOfWork.CompleteAsync() > 0;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var b = await _unitOfWork.Repository<Blog>().GetByIdAsync(id);
            if (b == null) return false;

            // Optional: check if has posts
            var posts = await _unitOfWork.Repository<Post>().FindAsync(p => p.BlogId == id);
            foreach (var p in posts) _unitOfWork.Repository<Post>().Delete(p);

            _unitOfWork.Repository<Blog>().Delete(b);
            return await _unitOfWork.CompleteAsync() > 0;
        }
    }
}
