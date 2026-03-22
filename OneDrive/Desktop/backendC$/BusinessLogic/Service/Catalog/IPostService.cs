using System.Collections.Generic;
using System.Threading.Tasks;
using OSBackend.Presentation.DTO;

namespace OSBackend.BusinessLogic.Service.Catalog
{
    public interface IPostService
    {
        Task<IEnumerable<PostDTO>> GetAllAsync(int? blogId = null, bool activeOnly = false);
        Task<PostDTO?> GetByIdAsync(int id);
        Task<PostDTO> CreateAsync(PostCreateDTO dto);
        Task<bool> UpdateAsync(int id, PostUpdateDTO dto);
        Task<bool> DeleteAsync(int id);
    }
}
