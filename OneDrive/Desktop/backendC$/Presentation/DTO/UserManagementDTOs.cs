using System;

namespace OSBackend.Presentation.DTO
{
    public class UserAdminDTO
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Role { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; }
    }

    public class ProfileUpdateDTO
    {
        public string Name { get; set; } = string.Empty;
        public string? Email { get; set; } // Email usually immutable or requires verification
    }

    public class ChangePasswordDTO
    {
        public string OldPassword { get; set; } = string.Empty;
        public string NewPassword { get; set; } = string.Empty;
    }
}
