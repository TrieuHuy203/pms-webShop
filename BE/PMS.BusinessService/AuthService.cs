using PMS.Contracts;
using PMS.DomainEntities;
using PMS.DTOs;
using System;
using System.Text.RegularExpressions;
using System.Threading.Tasks;

namespace PMS.BusinessService
{
    /// <summary>
    /// AuthService = xử lý business logic cho authentication
    /// Implement IAuthService (contract)
    /// </summary>
    public class AuthService : IAuthService
    {
        private readonly IUserRepository _userRepository;

        /// <summary>
        /// Constructor: inject IUserRepository
        /// </summary>
        public AuthService(IUserRepository userRepository)
        {
            _userRepository = userRepository ?? throw new ArgumentNullException(nameof(userRepository));
        }

        /// <summary>
        /// Xử lý đăng ký user mới
        /// </summary>
        public async Task<AuthResponse> RegisterAsync(RegisterRequest registerRequest)
        {
            try
            {
                // 1. Validate dữ liệu input
                ValidateRegisterRequest(registerRequest);

                // 2. Check email đã tồn tại chưa
                bool emailExists = await _userRepository.EmailExistsAsync(registerRequest.Email);
                if (emailExists)
                    throw new Exception($"Email '{registerRequest.Email}' already exists");

                // 3. Check username đã tồn tại chưa
                bool usernameExists = await _userRepository.UsernameExistsAsync(registerRequest.Username);
                if (usernameExists)
                    throw new Exception($"Username '{registerRequest.Username}' already exists");

                // 4. Hash password
                string passwordHash = HashPassword(registerRequest.Password);

                // 5. Tạo User entity mới
                var newUser = new User
                {
                    UserName = registerRequest.Username,
                    Email = registerRequest.Email,
                    PasswordHash = passwordHash,
                    FullName = registerRequest.FullName,
                    PhoneNumber = registerRequest.PhoneNumber,
                    IsActive = true,
                    CreatedDate = DateTime.UtcNow
                };

                // 6. Lưu vào database
                var createdUser = await _userRepository.AddUserAsync(newUser);

                // 7. Trả về response thành công
                return new AuthResponse
                {
                    Success = true,
                    Message = "Register successfully",
                    UserId = createdUser.Id,
                    Username = createdUser.UserName,
                    Email = createdUser.Email
                };
            }
            catch (Exception ex)
            {
                // Nếu có lỗi → trả về response thất bại
                return new AuthResponse
                {
                    Success = false,
                    Message = ex.Message,
                    UserId = null,
                    Username = null,
                    Email = null
                };
            }
        }

        /// <summary>
        /// Validate input: kiểm tra dữ liệu hợp lệ
        /// </summary>
        private void ValidateRegisterRequest(RegisterRequest request)
        {
            if (request == null)
                throw new Exception("Register request cannot be null");

            // Username
            if (string.IsNullOrWhiteSpace(request.Username))
                throw new Exception("Username cannot be empty");

            if (request.Username.Length < 3 || request.Username.Length > 20)
                throw new Exception("Username must be between 3 and 20 characters");

            if (!Regex.IsMatch(request.Username, @"^[a-zA-Z0-9_]+$"))
                throw new Exception("Username can only contain letters, numbers, and underscores");

            // Email
            if (string.IsNullOrWhiteSpace(request.Email))
                throw new Exception("Email cannot be empty");

            if (!Regex.IsMatch(request.Email, @"^[^@\s]+@[^@\s]+\.[^@\s]+$"))
                throw new Exception("Email format is invalid");

            // Password
            if (string.IsNullOrWhiteSpace(request.Password))
                throw new Exception("Password cannot be empty");

            if (request.Password.Length < 8)
                throw new Exception("Password must be at least 8 characters");

            if (!Regex.IsMatch(request.Password, @"^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$"))
                throw new Exception("Password must contain uppercase, lowercase, number, and special character (@$!%*?&)");

            // FullName
            if (string.IsNullOrWhiteSpace(request.FullName))
                throw new Exception("Full name cannot be empty");

            if (request.FullName.Length < 2 || request.FullName.Length > 100)
                throw new Exception("Full name must be between 2 and 100 characters");

            // PhoneNumber (nếu có)
            if (!string.IsNullOrWhiteSpace(request.PhoneNumber))
            {
                if (!Regex.IsMatch(request.PhoneNumber, @"^[0-9]{10,11}$"))
                    throw new Exception("Phone number must be 10-11 digits");
            }
        }

        /// <summary>
        /// Hash password bằng BCrypt
        /// </summary>
        public string HashPassword(string password)
        {
            return BCrypt.Net.BCrypt.HashPassword(password);
        }

        /// <summary>
        /// Verify password khi login
        /// </summary>
        public bool VerifyPassword(string password, string hash)
        {
            return BCrypt.Net.BCrypt.Verify(password, hash);
        }
        /// <summary>
/// Xử lý đăng nhập
/// </summary>
public async Task<AuthResponse> LoginAsync(LoginRequest loginRequest)
{
    try
    {
        // 1. Validate input
        if (string.IsNullOrWhiteSpace(loginRequest.UsernameOrEmail))
            throw new Exception("Username or Email is required");

        if (string.IsNullOrWhiteSpace(loginRequest.Password))
            throw new Exception("Password is required");

        // 2. Tìm user theo username hoặc email
        var user = await _userRepository.GetByUsernameOrEmailAsync(loginRequest.UsernameOrEmail);
        
        if (user == null)
            throw new Exception("Invalid username/email or password");

        // 3. Kiểm tra user có active không
        if (!user.IsActive)
            throw new Exception("Account is inactive");

        // 4. Verify password
        bool isPasswordValid = VerifyPassword(loginRequest.Password, user.PasswordHash);
        
        if (!isPasswordValid)
            throw new Exception("Invalid username/email or password");

        // 5. Return success response
        return new AuthResponse
        {
            Success = true,
            Message = "Login successfully",
            UserId = user.Id,
            Username = user.UserName,
            Email = user.Email
        };
    }
    catch (Exception ex)
    {
        return new AuthResponse
        {
            Success = false,
            Message = ex.Message,
            UserId = null,
            Username = null,
            Email = null
        };
    }
}
    }
}