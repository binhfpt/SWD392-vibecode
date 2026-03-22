using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using OSBackend.DataAccess.Models;
using OSBackend.DataAccess.Repository;
using OSBackend.Presentation.DTO.Catalog;

namespace OSBackend.BusinessLogic.Service.Catalog
{
    public class ReviewService : IReviewService
    {
        private readonly IUnitOfWork _unitOfWork;

        public ReviewService(IUnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }

        public async Task<IEnumerable<ReviewDTO>> GetProductReviewsAsync(int productId)
        {
            var reviews = await _unitOfWork.Repository<Review>().FindAsync(r => r.ProductId == productId);
            var dtos = new List<ReviewDTO>();
            
            foreach (var r in reviews)
            {
                var user = await _unitOfWork.Repository<User>().GetByIdAsync(r.UserId);
                dtos.Add(new ReviewDTO
                {
                    Id = r.Id,
                    ProductId = r.ProductId,
                    UserId = r.UserId,
                    UserName = user?.Name ?? "Anonymous",
                    Rating = r.Rating,
                    Comment = r.Comment,
                    CreatedAt = r.CreatedAt
                });
            }
            return dtos;
        }

        public async Task<ReviewDTO> AddReviewAsync(int userId, ReviewCreateDTO dto)
        {
            var review = new Review
            {
                UserId = userId,
                ProductId = dto.ProductId,
                Rating = dto.Rating < 1 ? 1 : (dto.Rating > 5 ? 5 : dto.Rating),
                Comment = dto.Comment,
                CreatedAt = DateTime.UtcNow
            };

            await _unitOfWork.Repository<Review>().AddAsync(review);
            await _unitOfWork.CompleteAsync();

            var user = await _unitOfWork.Repository<User>().GetByIdAsync(userId);
            
            return new ReviewDTO
            {
                Id = review.Id,
                ProductId = review.ProductId,
                UserId = review.UserId,
                UserName = user?.Name ?? "Anonymous",
                Rating = review.Rating,
                Comment = review.Comment,
                CreatedAt = review.CreatedAt
            };
        }

        public async Task<bool> DeleteReviewAsync(int userId, int reviewId)
        {
            var review = await _unitOfWork.Repository<Review>().GetByIdAsync(reviewId);
            if (review == null || review.UserId != userId) return false;

            _unitOfWork.Repository<Review>().Delete(review);
            await _unitOfWork.CompleteAsync();
            return true;
        }

        public async Task<IEnumerable<ReviewDTO>> GetAllReviewsAsync()
        {
            var reviews = await _unitOfWork.Repository<Review>().GetAllAsync();
            var dtos = new List<ReviewDTO>();
            foreach (var r in reviews)
            {
                var user = await _unitOfWork.Repository<User>().GetByIdAsync(r.UserId);
                dtos.Add(new ReviewDTO
                {
                    Id = r.Id,
                    ProductId = r.ProductId,
                    UserId = r.UserId,
                    UserName = user?.Name ?? "Anonymous",
                    Rating = r.Rating,
                    Comment = r.Comment,
                    CreatedAt = r.CreatedAt
                });
            }
            return dtos;
        }

        public async Task<bool> AdminDeleteReviewAsync(int reviewId)
        {
            var review = await _unitOfWork.Repository<Review>().GetByIdAsync(reviewId);
            if (review == null) return false;

            _unitOfWork.Repository<Review>().Delete(review);
            await _unitOfWork.CompleteAsync();
            return true;
        }
    }
}
