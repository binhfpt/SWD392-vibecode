using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using OSBackend.DataAccess.Models;
using OSBackend.DataAccess.Repository;
using OSBackend.Presentation.DTO;

namespace OSBackend.BusinessLogic.Service.Catalog
{
    public class PostService : IPostService
    {
        private readonly IUnitOfWork _unitOfWork;

        public PostService(IUnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }

        public async Task<IEnumerable<PostDTO>> GetAllAsync(int? blogId = null, bool activeOnly = false)
        {
            IEnumerable<Post> posts;
            if (blogId.HasValue)
            {
                posts = activeOnly 
                    ? await _unitOfWork.Repository<Post>().FindAsync(p => p.BlogId == blogId.Value && p.IsActive)
                    : await _unitOfWork.Repository<Post>().FindAsync(p => p.BlogId == blogId.Value);
            }
            else
            {
                posts = activeOnly 
                    ? await _unitOfWork.Repository<Post>().FindAsync(p => p.IsActive)
                    : await _unitOfWork.Repository<Post>().GetAllAsync();
            }

            var dtos = new List<PostDTO>();
            foreach (var p in posts)
            {
                var blog = await _unitOfWork.Repository<Blog>().GetByIdAsync(p.BlogId);
                dtos.Add(new PostDTO
                {
                    Id = p.Id,
                    BlogId = p.BlogId,
                    BlogTitle = blog?.Title,
                    Title = p.Title,
                    Content = p.Content,
                    ImageUrl = p.ImageUrl,
                    IsActive = p.IsActive,
                    CreatedAt = p.CreatedAt
                });
            }
            return dtos;
        }

        public async Task<PostDTO?> GetByIdAsync(int id)
        {
            var p = await _unitOfWork.Repository<Post>().GetByIdAsync(id);
            if (p == null) return null;

            var blog = await _unitOfWork.Repository<Blog>().GetByIdAsync(p.BlogId);
            return new PostDTO
            {
                Id = p.Id,
                BlogId = p.BlogId,
                BlogTitle = blog?.Title,
                Title = p.Title,
                Content = p.Content,
                ImageUrl = p.ImageUrl,
                IsActive = p.IsActive,
                CreatedAt = p.CreatedAt
            };
        }

        public async Task<PostDTO> CreateAsync(PostCreateDTO dto)
        {
            var p = new Post
            {
                BlogId = dto.BlogId,
                Title = dto.Title,
                Content = dto.Content,
                ImageUrl = dto.ImageUrl,
                IsActive = dto.IsActive,
                CreatedAt = System.DateTime.UtcNow
            };
            await _unitOfWork.Repository<Post>().AddAsync(p);
            await _unitOfWork.CompleteAsync();
            var result = await GetByIdAsync(p.Id);
            return result ?? throw new System.Exception("Failed to retrieve created post");
        }

        public async Task<bool> UpdateAsync(int id, PostUpdateDTO dto)
        {
            var p = await _unitOfWork.Repository<Post>().GetByIdAsync(id);
            if (p == null || p.Id != id) return false;

            p.BlogId = dto.BlogId;
            p.Title = dto.Title;
            p.Content = dto.Content;
            p.ImageUrl = dto.ImageUrl;
            p.IsActive = dto.IsActive;

            _unitOfWork.Repository<Post>().Update(p);
            return await _unitOfWork.CompleteAsync() > 0;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var p = await _unitOfWork.Repository<Post>().GetByIdAsync(id);
            if (p == null) return false;

            _unitOfWork.Repository<Post>().Delete(p);
            return await _unitOfWork.CompleteAsync() > 0;
        }
    }
}
