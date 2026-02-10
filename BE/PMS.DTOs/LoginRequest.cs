using System.ComponentModel.DataAnnotations;

namespace PMS.DTOs
{
    /// <summary>
    /// DTO cho request đăng nhập
    /// </summary>
    public class LoginRequest
    {
        /// <summary>
        /// Username hoặc Email
        /// </summary>
        [Required(ErrorMessage = "Username or Email is required")]
        public string UsernameOrEmail { get; set; } = null!;

        /// <summary>
        /// Password (plain text từ frontend)
        /// </summary>
        [Required(ErrorMessage = "Password is required")]
        [StringLength(100, MinimumLength = 8, 
            ErrorMessage = "Password must be at least 8 characters")]
        public string Password { get; set; } = null!;
    }
}