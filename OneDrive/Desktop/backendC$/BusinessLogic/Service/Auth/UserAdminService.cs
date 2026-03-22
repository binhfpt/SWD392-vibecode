using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using OSBackend.DataAccess.Models;
using OSBackend.DataAccess.Repository;
using OSBackend.Presentation.DTO;
using BCrypt.Net;

namespace OSBackend.BusinessLogic.Service.Auth
{
    public class UserAdminService : IUserAdminService
    {
        private readonly IUnitOfWork _unitOfWork;

        public UserAdminService(IUnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }

        public async Task<IEnumerable<UserAdminDTO>> GetAllUsersAsync()
        {
            var users = await _unitOfWork.Repository<User>().GetAllAsync();
            return users.Select(u => new UserAdminDTO
            {
                Id = u.Id,
                Name = u.Name,
                Email = u.Email,
                Role = u.Role,
                CreatedAt = u.CreatedAt
            });
        }

        public async Task<IEnumerable<UserAdminDTO>> GetCustomersAsync()
        {
            var customers = await _unitOfWork.Repository<User>().FindAsync(u => u.Role == "Customer");
            return customers.Select(u => new UserAdminDTO
            {
                Id = u.Id,
                Name = u.Name,
                Email = u.Email,
                Role = u.Role,
                CreatedAt = u.CreatedAt
            });
        }

        public async Task<UserAdminDTO?> GetUserByIdAsync(int id)
        {
            var u = await _unitOfWork.Repository<User>().GetByIdAsync(id);
            if (u == null) return null;
            return new UserAdminDTO
            {
                Id = u.Id,
                Name = u.Name,
                Email = u.Email,
                Role = u.Role,
                CreatedAt = u.CreatedAt
            };
        }

        public async Task<bool> UpdateProfileAsync(int userId, ProfileUpdateDTO dto)
        {
            var u = await _unitOfWork.Repository<User>().GetByIdAsync(userId);
            if (u == null) return false;

            u.Name = dto.Name;
            // Email update might need more logic (verification, etc.)
            if (!string.IsNullOrEmpty(dto.Email)) u.Email = dto.Email;

            _unitOfWork.Repository<User>().Update(u);
            return await _unitOfWork.CompleteAsync() > 0;
        }

        public async Task<bool> ChangePasswordAsync(int userId, ChangePasswordDTO dto)
        {
            var u = await _unitOfWork.Repository<User>().GetByIdAsync(userId);
            if (u == null) return false;

            if (!BCrypt.Net.BCrypt.Verify(dto.OldPassword, u.PasswordHash))
                return false;

            u.PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.NewPassword);
            _unitOfWork.Repository<User>().Update(u);
            return await _unitOfWork.CompleteAsync() > 0;
        }
    }
}
