/**
 * FILE: App.tsx
 * MỤC ĐÍCH: Root component của ứng dụng, quản lý routing
 *
 * ROUTES:
 * - /login: Trang đăng nhập (LoginPage)
 * - /register: Trang đăng ký (RegisterPage)
 * - /: Redirect về /login (mặc định)
 */

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { LoginPage } from "./pages/Login/LoginPage";
import { RegisterPage } from "./pages/Register/RegisterPage";
import { AddProductPage } from "./pages/Products/AddProductPage";
import { ProductListPage } from "./pages/Products/ProductListPage";
import { EditProductPage } from "./pages/Products/EditProductPage";
import { ProductDetailPage } from "./pages/Products/ProductDetailPage";
import { AdminHomePage } from "./pages/Admin/AdminHomePage";
import { UserListPage } from "./pages/Users/UserListPage";
import { UserDetailPage } from "./pages/Users/UserDetailPage";
import { UserEditPage } from "./pages/Users/UserEditPage";
import { UserCreatePage } from "./pages/Users/UserCreatePage";
import { UserLogPage } from "./pages/Logs/UserLogPage";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        {/* Route: Trang đăng nhập */}
        <Route path="/login" element={<LoginPage />} />

        {/* Route: Admin dashboard */}
        <Route path="/admin" element={<AdminHomePage />} />

        {/* Route: Quản lý người dùng */}
        <Route path="/users" element={<UserListPage />} />

        {/* Route: Chi tiết người dùng */}
        <Route path="/users/:id" element={<UserDetailPage />} />

        {/* Route: Sửa người dùng */}
        <Route path="/users/edit/:id" element={<UserEditPage />} />

        {/* Route: Thêm người dùng */}
        <Route path="/users/create" element={<UserCreatePage />} />

        {/* Route: User logs */}
        <Route path="/logs" element={<UserLogPage />} />

        {/* Route: Trang đăng ký */}
        <Route path="/register" element={<RegisterPage />} />

        {/* Route: Thêm sản phẩm */}
        <Route path="/products/add" element={<AddProductPage />} />

        {/* Route: Quản lý sản phẩm */}
        <Route path="/products" element={<ProductListPage />} />

        {/* Route: Chi tiết sản phẩm */}
        <Route path="/products/:id" element={<ProductDetailPage />} />

        {/* Route: Sửa sản phẩm */}
        <Route path="/products/edit/:id" element={<EditProductPage />} />

        {/* Route: Trang chủ (mặc định redirect về login) */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* Route: 404 Not Found (nếu user vào URL không tồn tại) */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
