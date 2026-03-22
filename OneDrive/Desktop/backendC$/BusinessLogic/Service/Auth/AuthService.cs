using System;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using System.Threading.Tasks;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;
using OSBackend.DataAccess.Models;
using OSBackend.DataAccess.Repository;
using OSBackend.Presentation.DTO.Auth;
using OSBackend.Presentation.DTO.User;

namespace OSBackend.BusinessLogic.Service.Auth
{
    public class AuthService : IAuthService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IConfiguration _configuration;

        public AuthService(IUnitOfWork unitOfWork, IConfiguration configuration)
        {
            _unitOfWork = unitOfWork;
            _configuration = configuration;
        }

        public async Task<AuthResponseDto> RegisterAsync(RegisterDto request)
        {
            var userRepo = _unitOfWork.Repository<User>();
            var existingUsers = await userRepo.FindAsync(u => u.Email == request.Email);
            
            if (System.Linq.Enumerable.Any(existingUsers))
            {
                return new AuthResponseDto { Success = false, Message = "Email already in use." };
            }

            var user = new User
            {
                Name = request.Name,
                Email = request.Email,
                Phone = request.Phone,
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.Password),
                Role = "Customer",
                CreatedAt = DateTime.UtcNow,
                IsActive = true
            };

            await userRepo.AddAsync(user);
            await _unitOfWork.CompleteAsync();

            return new AuthResponseDto { Success = true, Message = "Registration successful." };
        }

        public async Task<AuthResponseDto> LoginAsync(LoginDto request)
        {
            var userRepo = _unitOfWork.Repository<User>();
            var userList = await userRepo.FindAsync(u => u.Email == request.Email);
            var user = System.Linq.Enumerable.FirstOrDefault(userList);

            if (user == null || !BCrypt.Net.BCrypt.Verify(request.Password, user.PasswordHash))
            {
                 return new AuthResponseDto { Success = false, Message = "Invalid email or password." };
            }

            if (!user.IsActive)
            {
                 return new AuthResponseDto { Success = false, Message = "Account is inactive." };
            }

            var token = GenerateJwtToken(user);
            
            return new AuthResponseDto 
            { 
                Success = true, 
                Message = "Login successful.", 
                Token = token,
                User = new UserDto
                {
                    Id = user.Id,
                    Name = user.Name,
                    Email = user.Email,
                    Role = user.Role,
                    Phone = user.Phone
                }
            };
        }

        private string GenerateJwtToken(User user)
        {
            var jwtSettingsSection = _configuration.GetSection("Jwt");
            var keyString = jwtSettingsSection["Key"] ?? "b2c1592c300ff0976527b140cc53d4c38d38bf0303328e9d300c0a90aa159752_SecureRandomKeyHere";
            var key = Encoding.ASCII.GetBytes(keyString);
            
            var tokenHandler = new JwtSecurityTokenHandler();
            var tokenDescriptor = new SecurityTokenDescriptor
            {
                Subject = new ClaimsIdentity(new[]
                {
                    new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
                    new Claim(ClaimTypes.Email, user.Email),
                    new Claim(ClaimTypes.Role, user.Role),
                    new Claim(ClaimTypes.Name, user.Name)
                }),
                Expires = DateTime.UtcNow.AddDays(7),
                SigningCredentials = new SigningCredentials(new SymmetricSecurityKey(key), SecurityAlgorithms.HmacSha256Signature)
            };

            var token = tokenHandler.CreateToken(tokenDescriptor);
            return tokenHandler.WriteToken(token);
        }
    }
}

