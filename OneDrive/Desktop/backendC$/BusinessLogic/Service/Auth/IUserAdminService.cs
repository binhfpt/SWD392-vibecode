using System.Collections.Generic;
using System.Threading.Tasks;
using OSBackend.Presentation.DTO;

namespace OSBackend.BusinessLogic.Service.Auth
{
    public interface IUserAdminService
    {
        Task<IEnumerable<UserAdminDTO>> GetAllUsersAsync();
        Task<IEnumerable<UserAdminDTO>> GetCustomersAsync();
        Task<UserAdminDTO?> GetUserByIdAsync(int id);
        Task<bool> UpdateProfileAsync(int userId, ProfileUpdateDTO dto);
        Task<bool> ChangePasswordAsync(int userId, ChangePasswordDTO dto);
    }
}
