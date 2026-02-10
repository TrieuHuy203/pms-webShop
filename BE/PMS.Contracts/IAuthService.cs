using PMS.DTOs;
using System.Threading.Tasks;

namespace PMS.Contracts
{
    /// <summary>
    /// Interface định nghĩa các method xử lý authentication (xác thực)
    /// Service Pattern: Tách biệt business logic ra khỏi controller
    /// 
    /// LỢI ÍCH:
    /// 1. Controller chỉ nhận request và gọi service (mỏng, đơn giản)
    /// 2. Business logic tập trung ở service (dễ maintain, test)
    /// 3. Có thể tái sử dụng service ở nhiều controller khác nhau
    /// </summary>
    public interface IAuthService
    {
        /// <summary>
        /// Xử lý toàn bộ logic đăng ký user mới
        /// 
        /// QUY TRÌNH XỬ LÝ (7 BƯỚC):
        /// 1. Validate dữ liệu (email format, password mạnh, required fields...)
        /// 2. Check email đã tồn tại chưa (gọi repository.EmailExistsAsync)
        /// 3. Check username đã tồn tại chưa (gọi repository.UsernameExistsAsync)
        /// 4. Hash password (dùng BCrypt - one-way encryption)
        /// 5. Tạo User entity (với PasswordHash, không phải Password thường)
        /// 6. Lưu vào database (gọi repository.AddUserAsync)
        /// 7. Return AuthResponse (success/fail + message)
        /// 
        /// XỬ LÝ LỖI:
        /// - Nếu validation fail → return AuthResponse { Success = false, Message = "..." }
        /// - Nếu email exists → return AuthResponse { Success = false, Message = "Email already exists" }
        /// - Nếu username exists → return AuthResponse { Success = false, Message = "Username already exists" }
        /// - Nếu database error → return AuthResponse { Success = false, Message = "Database error" }
        /// </summary>
        /// <param name="registerRequest">
        /// RegisterRequest DTO từ Frontend
        /// Chứa: Username, Email, Password (plain text), FullName, PhoneNumber
        /// </param>
        /// <returns>
        /// Task<AuthResponse> - Async operation trả về AuthResponse:
        /// 
        /// THÀNH CÔNG:
        /// {
        ///   Success = true,
        ///   Message = "Register successfully",
        ///   UserId = 1,
        ///   Username = "john_doe",
        ///   Email = "john@example.com"
        /// }
        /// 
        /// THẤT BẠI:
        /// {
        ///   Success = false,
        ///   Message = "Email already exists", (hoặc lý do lỗi khác)
        ///   UserId = null,
        ///   Username = null,
        ///   Email = null
        /// }
        /// </returns>
        Task<AuthResponse> RegisterAsync(RegisterRequest registerRequest);
Task<AuthResponse> LoginAsync(LoginRequest loginRequest);
        /// <summary>
        /// Hash (mã hóa) password để lưu vào database
        /// 
        /// CÁCH HOẠT ĐỘNG:
        /// - Dùng BCrypt algorithm (one-way encryption)
        /// - Input: "Abc@123456" (plain text - 11 ký tự)
        /// - Output: "$2a$11$N9qo8uLOickgx2ZMRZoMye..." (hash - 60 ký tự)
        /// - KHÔNG THỂ reverse (giải mã ngược) từ hash về password
        /// 
        /// TẠI SAO HASH?
        /// 1. Bảo mật: Database bị hack → hacker chỉ thấy hash, không thấy password
        /// 2. Best practice: KHÔNG BAO GIỜ lưu password dạng plain text
        /// 3. Tuân thủ quy định bảo mật (GDPR, ISO 27001...)
        /// 
        /// SỬ DỤNG KHI:
        /// - User đăng ký → hash password trước khi lưu DB
        /// - User đổi password → hash password mới
        /// </summary>
        /// <param name="password">
        /// Password dạng plain text (chưa mã hóa)
        /// VD: "Abc@123456"
        /// </param>
        /// <returns>
        /// string - Password đã hash (60 ký tự)
        /// VD: "$2a$11$N9qo8uLOickgx2ZMRZoMyeIjbXYmVu.KPhTmZJu1h1.s9H4JX.gFu"
        /// </returns>
        string HashPassword(string password);

        /// <summary>
        /// Verify (kiểm tra) password khi user login
        /// 
        /// CÁCH HOẠT ĐỘNG:
        /// 1. User nhập password: "Abc@123456"
        /// 2. Lấy PasswordHash từ database: "$2a$11$N9qo8uLO..."
        /// 3. BCrypt verify: so sánh password với hash
        /// 4. Return true nếu match, false nếu không match
        /// 
        /// SỬ DỤNG KHI:
        /// - User login → verify password với hash trong DB
        /// - User đổi password → verify old password trước khi đổi
        /// 
        /// LƯU Ý:
        /// - KHÔNG dùng == để so sánh password với hash
        /// - Phải dùng BCrypt.Verify() (có thuật toán đặc biệt)
        /// </summary>
        /// <param name="password">
        /// Password user nhập vào (plain text)
        /// VD: "Abc@123456"
        /// </param>
        /// <param name="hash">
        /// PasswordHash lấy từ database (đã mã hóa)
        /// VD: "$2a$11$N9qo8uLOickgx2ZMRZoMye..."
        /// </param>
        /// <returns>
        /// bool:
        /// - true: Password đúng (user có thể login)
        /// - false: Password sai (từ chối login)
        /// </returns>
        bool VerifyPassword(string password, string hash);
    }
}