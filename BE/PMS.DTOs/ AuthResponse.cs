using System;
namespace PMS.DTOs
{
    /// <summary>
    /// DTO (Data Transfer Object) cho response authentication
    /// Object này gửi kết quả từ Backend về Frontend
    /// Dùng cho cả Register và Login
    /// </summary>
    public class AuthResponse
    {
        /// <summary>
        /// Trạng thái thành công hay thất bại
        /// true = thành công
        /// false = thất bại (có lỗi)
        /// </summary>
        public bool Success { get; set; }

        /// <summary>
        /// Message giải thích kết quả
        /// Ví dụ thành công: "Register successfully"
        /// Ví dụ thất bại: "Email already exists"
        /// </summary>
        public string Message { get; set; } = null!;

        /// <summary>
        /// Id của user vừa tạo (nếu đăng ký thành công)
        /// null nếu đăng ký thất bại
        /// Ví dụ: 1, 2, 3...
        /// </summary>
        public int? UserId { get; set; } // ? = nullable (có thể null)

        /// <summary>
        /// Username của user vừa tạo (nếu đăng ký thành công)
        /// null nếu đăng ký thất bại
        /// Ví dụ: "john_doe"
        /// </summary>
        public string? Username { get; set; } // ? = nullable

        /// <summary>
        /// Email của user vừa tạo (nếu đăng ký thành công)
        /// null nếu đăng ký thất bại
        /// Ví dụ: "john@example.com"
        /// </summary>
        public string? Email { get; set; } // ? = nullable
    }
}