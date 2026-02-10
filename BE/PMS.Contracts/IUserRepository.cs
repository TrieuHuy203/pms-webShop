using PMS.DomainEntities;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace PMS.Contracts
{
    /// <summary>
    /// Interface định nghĩa các method truy cập database cho User
    /// Repository Pattern: Tách biệt logic truy cập dữ liệu ra khỏi business logic
    /// 
    /// LỢI ÍCH:
    /// 1. Dễ test (có thể mock repository)
    /// 2. Dễ thay đổi implementation (không ảnh hưởng code khác)
    /// 3. Dependency Injection (loose coupling)
    /// </summary>
    public interface IUserRepository
    {
        /// <summary>
        /// Kiểm tra xem email đã tồn tại trong database chưa
        /// 
        /// CÁCH HOẠT ĐỘNG:
        /// - Query database: SELECT COUNT(*) FROM Users WHERE Email = @email
        /// - Nếu count > 0 → return true (email đã có)
        /// - Nếu count = 0 → return false (email chưa có, có thể dùng)
        /// 
        /// SỬ DỤNG KHI:
        /// - User đăng ký → cần check email unique
        /// - Tránh duplicate email trong database
        /// </summary>
        /// <param name="email">Email cần kiểm tra (VD: "john@example.com")</param>
        /// <returns>
        /// Task<bool> - Async operation trả về boolean:
        /// - true: Email đã tồn tại (KHÔNG thể dùng để đăng ký)
        /// - false: Email chưa có (CÓ THỂ dùng để đăng ký)
        /// </returns>
        Task<bool> EmailExistsAsync(string email);

        /// <summary>
        /// Kiểm tra xem username đã tồn tại trong database chưa
        /// 
        /// CÁCH HOẠT ĐỘNG:
        /// - Query database: SELECT COUNT(*) FROM Users WHERE UserName = @username
        /// - Nếu count > 0 → return true (username đã có)
        /// - Nếu count = 0 → return false (username chưa có, có thể dùng)
        /// 
        /// SỬ DỤNG KHI:
        /// - User đăng ký → cần check username unique
        /// - Tránh duplicate username trong database
        /// </summary>
        /// <param name="username">Username cần kiểm tra (VD: "john_doe")</param>
        /// <returns>
        /// Task<bool> - Async operation trả về boolean:
        /// - true: Username đã tồn tại (KHÔNG thể dùng để đăng ký)
        /// - false: Username chưa có (CÓ THỂ dùng để đăng ký)
        /// </returns>
        Task<bool> UsernameExistsAsync(string username);

        /// <summary>
        /// Thêm user mới vào database
        /// 
        /// CÁCH HOẠT ĐỘNG:
        /// 1. Nhận User object (chưa có Id)
        /// 2. INSERT vào database: INSERT INTO Users (UserName, Email, ...) VALUES (...)
        /// 3. Database tự động tạo Id (auto-increment)
        /// 4. Return User object (đã có Id)
        /// 
        /// SỬ DỤNG KHI:
        /// - Sau khi validate xong, lưu user mới vào database
        /// - Sau khi hash password, tạo User entity và lưu
        /// 
        /// LƯU Ý:
        /// - User.Id = 0 khi truyền vào (chưa có Id)
        /// - User.Id = 1,2,3... khi return (database tự tạo)
        /// </summary>
        /// <param name="user">
        /// User object cần thêm vào database
        /// Chứa: UserName, Email, PasswordHash, FullName, PhoneNumber...
        /// KHÔNG chứa Id (database sẽ tự tạo)
        /// </param>
        /// <returns>
        /// Task<User> - Async operation trả về User object:
        /// - User với Id đã được database tự sinh
        /// - VD: User.Id = 1 (user đầu tiên)
        /// </returns>
        Task<User> AddUserAsync(User user);
        /// <summary>
/// Tìm user theo username hoặc email
/// </summary>
/// <param name="usernameOrEmail">Username hoặc Email</param>
/// <returns>User nếu tìm thấy, null nếu không</returns>
Task<User?> GetByUsernameOrEmailAsync(string usernameOrEmail);

        Task<List<User>> GetAllAsync(string? keyword = null);
        Task<User?> GetByIdAsync(int id);
        Task UpdateAsync(User user);
        Task DeleteAsync(User user);
    }
}