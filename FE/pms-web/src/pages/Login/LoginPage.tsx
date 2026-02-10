/**
 * FILE: LoginPage.tsx
 * MỤC ĐÍCH: Trang đăng nhập cho user
 *
 * CHỨC NĂNG:
 * 1. Hiển thị form với 2 field: UsernameOrEmail và Password
 * 2. Validate input trước khi submit (email format, password length)
 * 3. Gọi API /api/auth/login qua authService
 * 4. Xử lý response:
 *    - Success → Lưu user info vào localStorage → Chuyển đến trang Home
 *    - Failed → Hiển thị error message
 *
 * FLOW:
 * User nhập username/email + password → Click Login
 * → Validate → Call API → Hiển thị kết quả
 */

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { LoginRequest, AuthResponse } from "../../types/auth.types";
import { authService } from "../../services/authService";
import "./LoginPage.css";

export const LoginPage: React.FC = () => {
  // useNavigate: hook của React Router để chuyển trang
  const navigate = useNavigate();

  // ============================================
  // 1. STATE MANAGEMENT (Quản lý trạng thái)
  // ============================================

  /**
   * formData: Dữ liệu form (input của user)
   * useState<LoginRequest>: Type safety - đảm bảo đúng cấu trúc
   */
  const [formData, setFormData] = useState<LoginRequest>({
    usernameOrEmail: "", // Username HOẶC Email (backend sẽ check cả 2)
    password: "", // Password (plain text, sẽ verify trên backend)
  });

  /**
   * loading: Trạng thái đang gọi API
   * true → Disable button, hiển thị "Logging in..."
   * false → Enable button, hiển thị "Login"
   */
  const [loading, setLoading] = useState(false);

  /**
   * error: Thông báo lỗi từ backend hoặc validation
   * VD: "Invalid username/email or password"
   */
  const [error, setError] = useState("");

  /**
   * errors: Lỗi validation cho từng field
   * VD: { username: "Username is required", password: "Password is required" }
   */
  const [errors, setErrors] = useState<Record<string, string>>({});

  // ============================================
  // 2. VALIDATION LOGIC (Kiểm tra dữ liệu)
  // ============================================

  /**
   * validateForm: Kiểm tra form trước khi submit
   *
   * QUY TẮC:
   * - Username/Email: Bắt buộc nhập
   * - Password: Bắt buộc nhập, ít nhất 8 ký tự
   *
   * RETURN:
   * - true: Form hợp lệ, cho phép submit
   * - false: Form không hợp lệ, hiển thị lỗi
   */
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Check username/email
    if (!formData.usernameOrEmail.trim()) {
      newErrors.usernameOrEmail = "Username or Email is required";
    }

    // Check password
    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ============================================
  // 3. EVENT HANDLERS (Xử lý sự kiện)
  // ============================================

  /**
   * handleChange: Xử lý khi user nhập vào input
   *
   * CÁCH HOẠT ĐỘNG:
   * 1. Lấy name và value từ input (VD: name="username", value="john_doe")
   * 2. Cập nhật formData với giá trị mới
   * 3. Xóa error message của field đó (nếu có)
   *
   * VD: User nhập "john_doe" vào username field
   * → formData = { username: "john_doe", password: "" }
   * → errors.username = "" (xóa lỗi)
   */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    // Cập nhật formData
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Xóa error cho field này
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  /**
   * handleSubmit: Xử lý khi user submit form (click Login button)
   *
   * FLOW (5 BƯỚC):
   * 1. Prevent default (ngăn reload page)
   * 2. Validate form (kiểm tra dữ liệu)
   * 3. Set loading = true (disable button)
   * 4. Call API authService.login()
   * 5. Xử lý response:
   *    - Success → Lưu user info → Navigate to home
   *    - Failed → Hiển thị error
   */
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    // BƯỚC 1: Prevent default behavior (ngăn form reload page)
    e.preventDefault();

    // BƯỚC 2: Validate form trước
    if (!validateForm()) {
      return; // Dừng nếu validation fail
    }

    // BƯỚC 3: Set loading state
    setLoading(true);
    setError(""); // Xóa error cũ

    try {
      // BƯỚC 4: Call API login
      const response: AuthResponse = await authService.login(formData);

      // BƯỚC 5: Xử lý response
      if (response.success) {
        // SUCCESS: Login thành công!

        // Lưu user info vào localStorage (để dùng sau)
        localStorage.setItem(
          "user",
          JSON.stringify({
            userId: response.userId,
            username: response.username,
            email: response.email,
          }),
        );

        // Lưu token nếu có (sẽ thêm sau khi BE có JWT)
        // localStorage.setItem('token', response.token);

        // Chuyển hướng về trang home (hoặc dashboard)
        // TODO: Tạo HomePage sau
        alert(`✅ Welcome back, ${response.username}!`);
        navigate("/"); // Chuyển về trang home
      } else {
        // FAILED: Login thất bại
        setError(response.message || "Login failed");
      }
    } catch (err: unknown) {
      // LỖI KHÔNG MONG MUỐN: Network error, server error...
      console.error("Login error:", err);
      setError("An error occurred during login. Please try again.");
    } finally {
      // BƯỚC 6: Tắt loading (dù success hay fail)
      setLoading(false);
    }
  };

  // ============================================
  // 4. RENDER UI (Hiển thị giao diện)
  // ============================================

  return (
    <div className="login-container">
      <div className="login-card">
        {/* Header */}
        <h1>Login</h1>
        <p className="subtitle">Welcome back! Please login to your account.</p>

        {/* Error Message (nếu có) */}
        {error && <div className="error-message">⚠️ {error}</div>}

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {/* Field 1: Username or Email */}
          <div className="form-group">
            <label htmlFor="usernameOrEmail">Username or Email</label>
            <input
              type="text"
              id="usernameOrEmail"
              name="usernameOrEmail"
              placeholder="Enter your username or email"
              value={formData.usernameOrEmail}
              onChange={handleChange}
              className={errors.usernameOrEmail ? "input-error" : ""}
              disabled={loading}
            />
            {errors.usernameOrEmail && (
              <span className="field-error">{errors.usernameOrEmail}</span>
            )}
          </div>

          {/* Field 2: Password */}
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              className={errors.password ? "input-error" : ""}
              disabled={loading}
            />
            {errors.password && (
              <span className="field-error">{errors.password}</span>
            )}
          </div>

          {/* Submit Button */}
          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Link to Register */}
        <div className="footer-link">
          Don't have an account? <Link to="/register">Register here</Link>
        </div>
      </div>
    </div>
  );
};
