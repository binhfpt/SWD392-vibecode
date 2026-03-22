using System.Collections.Generic;
using System.Threading.Tasks;
using OSBackend.Presentation.DTO.Catalog;

namespace OSBackend.BusinessLogic.Service.Catalog
{
    public interface IReviewService
    {
        Task<IEnumerable<ReviewDTO>> GetProductReviewsAsync(int productId);
        Task<ReviewDTO> AddReviewAsync(int userId, ReviewCreateDTO dto);
        Task<bool> DeleteReviewAsync(int userId, int reviewId);
        Task<IEnumerable<ReviewDTO>> GetAllReviewsAsync();
        Task<bool> AdminDeleteReviewAsync(int reviewId);
    }
}
