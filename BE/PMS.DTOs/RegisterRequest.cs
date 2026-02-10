using System.ComponentModel.DataAnnotations;

namespace PMS.DTOs
{
    /// <summary>
    /// DTO (Data Transfer Object) cho request đăng ký user
    /// Object này nhận dữ liệu từ Frontend khi user submit form đăng ký
    /// </summary>
    public class RegisterRequest
    {
        /// <summary>
        /// Tên đăng nhập (username)
        /// Ví dụ: "john_doe"
        /// </summary>
        [Required(ErrorMessage = "Username is required")] // Bắt buộc phải nhập
        [StringLength(20, MinimumLength = 3, // Độ dài từ 3-20 ký tự
            ErrorMessage = "Username must be between 3 and 20 characters")]
        public string Username { get; set; } = null!;

        /// <summary>
        /// Email của user
        /// Ví dụ: "john@example.com"
        /// </summary>
        [Required(ErrorMessage = "Email is required")] // Bắt buộc phải nhập
        [EmailAddress(ErrorMessage = "Email format is invalid")] // Phải đúng format email
        public string Email { get; set; } = null!;

        /// <summary>
        /// Mật khẩu (chưa mã hóa - plain text)
        /// Frontend gửi lên, Backend sẽ hash trước khi lưu DB
        /// Ví dụ: "Abc@123456"
        /// </summary>
        [Required(ErrorMessage = "Password is required")] // Bắt buộc phải nhập
        [StringLength(100, MinimumLength = 8, // Tối thiểu 8 ký tự
            ErrorMessage = "Password must be at least 8 characters")]
        public string Password { get; set; } = null!;

        /// <summary>
        /// Tên đầy đủ của user
        /// Ví dụ: "John Doe"
        /// </summary>
        [Required(ErrorMessage = "Full name is required")] // Bắt buộc phải nhập
        [StringLength(100, MinimumLength = 2, // Độ dài từ 2-100 ký tự
            ErrorMessage = "Full name must be between 2 and 100 characters")]
        public string FullName { get; set; } = null!;

        /// <summary>
        /// Số điện thoại (không bắt buộc - optional)
        /// Ví dụ: "0123456789"
        /// </summary>
        [Phone(ErrorMessage = "Phone number format is invalid")] // Phải đúng format SĐT
        public string? PhoneNumber { get; set; } // ? = nullable (có thể null)
    }
}