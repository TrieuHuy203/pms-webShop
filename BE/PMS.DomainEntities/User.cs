using System;

namespace PMS.DomainEntities
{
    /// <summary>
    /// Entity User - Đại diện cho bảng Users trong database
    /// </summary>
    public class User
    {
        /// <summary>
        /// Id tự động tăng từ database
        /// </summary>
        public int Id { get; set; }

        /// <summary>
        /// Tên đăng nhập - phải duy nhất
        /// </summary>
        public string UserName { get; set; } = null!;

        /// <summary>
        /// Email - phải duy nhất
        /// </summary>
        public string Email { get; set; } = null!;

        /// <summary>
        /// Mật khẩu đã mã hóa (hash)
        /// </summary>
        public string PasswordHash { get; set; } = null!;

        /// <summary>
        /// Tên đầy đủ
        /// </summary>
        public string FullName { get; set; } = null!;

        /// <summary>
        /// Số điện thoại (tuỳ chọn)
        /// </summary>
        public string? PhoneNumber { get; set; }

        /// <summary>
        /// Trạng thái hoạt động
        /// </summary>
        public bool IsActive { get; set; }

        /// <summary>
        /// Ngày tạo
        /// </summary>
        public DateTime CreatedDate { get; set; }

        /// <summary>
        /// Ngày cập nhật lần cuối
        /// </summary>
        public DateTime? LastModifiedDate { get; set; }
    }
}