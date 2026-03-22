using System.Threading.Tasks;
using OSBackend.Presentation.DTO.Auth;

namespace OSBackend.BusinessLogic.Service.Auth
{
    public interface IAuthService
    {
        Task<AuthResponseDto> RegisterAsync(RegisterDto request);
        Task<AuthResponseDto> LoginAsync(LoginDto request);
    }
}

