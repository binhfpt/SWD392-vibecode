using System.Collections.Generic;
using System.Threading.Tasks;
using OSBackend.Presentation.DTO;

namespace OSBackend.BusinessLogic.Service.Catalog
{
    public interface IBlogService
    {
        Task<IEnumerable<BlogDTO>> GetAllAsync(bool activeOnly = false);
        Task<BlogDTO?> GetByIdAsync(int id);
        Task<BlogDTO> CreateAsync(BlogCreateDTO dto);
        Task<bool> UpdateAsync(int id, BlogUpdateDTO dto);
        Task<bool> DeleteAsync(int id);
    }
}
