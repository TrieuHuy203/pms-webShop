/**
 * FILE: auth.types.ts
 * MỤC ĐÍCH: Định nghĩa các TypeScript types cho authentication
 * 
 * TYPES:
 * 1. RegisterRequest: DTO gửi lên API /register
 * 2. LoginRequest: DTO gửi lên API /login
 * 3. AuthResponse: DTO nhận về từ API (register/login)
 * 4. User: Entity user trong hệ thống
 */

// ============================================
// 1. REGISTER REQUEST (Dữ liệu đăng ký)
// ============================================
/**
 * RegisterRequest: Dữ liệu user nhập khi đăng ký
 * 
 * CẤU TRÚC:
 * - username: Tên đăng nhập (3-20 ký tự)
 * - email: Email (format hợp lệ)
 * - password: Mật khẩu (min 8 ký tự, có uppercase, lowercase, số, ký tự đặc biệt)
 * - fullName: Họ tên đầy đủ
 * - phoneNumber: Số điện thoại (optional)
 * 
 * SỬ DỤNG: authService.register(data)
 */
export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  fullName: string;
  phoneNumber: string;
}

// ============================================
// 2. LOGIN REQUEST (Dữ liệu đăng nhập)
// ============================================
/**
 * LoginRequest: Dữ liệu user nhập khi đăng nhập
 * 
 * CẤU TRÚC:
 * - username: Username HOẶC Email (backend check cả 2)
 * - password: Mật khẩu (plain text, sẽ verify trên backend)
 * 
 * LƯU Ý:
 * - Field "username" có thể chứa username HOẶC email
 * - Backend sẽ dùng GetByUsernameOrEmailAsync() để tìm user
 * 
 * SỬ DỤNG: authService.login(data)
 */
export interface LoginRequest {
  usernameOrEmail: string;  // Username HOẶC Email
  password: string;  // Plain text password
}

// ============================================
// 3. AUTH RESPONSE (Kết quả từ API)
// ============================================
/**
 * AuthResponse: Response từ API /register và /login
 * 
 * CẤU TRÚC:
 * - success: true/false (thành công/thất bại)
 * - message: Thông báo ("Register successfully", "Login successfully", "Email already exists"...)
 * - userId: ID của user (nếu thành công)
 * - username: Username của user (nếu thành công)
 * - email: Email của user (nếu thành công)
 * 
 * VD SUCCESS:
 * {
 *   success: true,
 *   message: "Login successfully",
 *   userId: 1,
 *   username: "john_doe",
 *   email: "john@example.com"
 * }
 * 
 * VD FAILED:
 * {
 *   success: false,
 *   message: "Invalid username/email or password",
 *   userId: null,
 *   username: null,
 *   email: null
 * }
 */
export interface AuthResponse {
  success: boolean;
  message: string;
  userId: number | null;
  username: string | null;
  email: string | null;
}

// ============================================
// 4. USER ENTITY (Entity user trong hệ thống)
// ============================================
/**
 * User: Entity đại diện cho user trong hệ thống
 * 
 * CẤU TRÚC: Mapping từ C# User entity
 * - id: Primary key
 * - username: Username (unique)
 * - email: Email (unique)
 * - fullName: Họ tên đầy đủ
 * - phoneNumber: Số điện thoại
 * - isActive: Trạng thái active/inactive
 * 
 * SỬ DỤNG:
 * - Lưu vào localStorage sau khi login
 * - Hiển thị thông tin user trong header/sidebar
 */
export interface User {
  id: number;
  username: string;
  email: string;
  fullName: string;
  phoneNumber: string;
  isActive: boolean;
}
