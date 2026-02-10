import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUser } from "../../services/userservice";
import type { UserCreateRequest } from "../../types/user.types";
import "./UserEditPage.css";

export function UserCreatePage() {
  const navigate = useNavigate();
  const [form, setForm] = useState<UserCreateRequest>({
    userName: "",
    email: "",
    fullName: "",
    phoneNumber: "",
    password: "",
    isActive: true,
  });

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      await createUser(form);
      navigate("/users");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Create user failed";
      setError(message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="user-edit-page">
      <div className="user-edit-card">
        <div className="user-edit-header">
          <div>
            <h1>Thêm người dùng</h1>
            <p>Tạo tài khoản mới cho hệ thống.</p>
          </div>
          <button type="button" className="btn secondary" onClick={() => navigate("/users")}>Quay lại</button>
        </div>

        <form onSubmit={handleSubmit} className="user-edit-form">
          <div className="form-field">
            <label>Username</label>
            <input name="userName" value={form.userName} onChange={handleChange} required />
          </div>
          <div className="form-field">
            <label>Email</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} required />
          </div>
          <div className="form-field">
            <label>Họ tên</label>
            <input name="fullName" value={form.fullName} onChange={handleChange} required />
          </div>
          <div className="form-field">
            <label>Số điện thoại</label>
            <input name="phoneNumber" value={form.phoneNumber ?? ""} onChange={handleChange} />
          </div>
          <div className="form-field">
            <label>Mật khẩu</label>
            <input name="password" type="password" value={form.password} onChange={handleChange} required />
          </div>
          <label className="toggle">
            <input type="checkbox" name="isActive" checked={form.isActive} onChange={handleChange} />
            <span>Hoạt động</span>
          </label>

          {error && <p style={{ color: "crimson" }}>{error}</p>}

          <div className="actions">
            <button type="submit" className="btn primary" disabled={saving}>
              {saving ? "Đang lưu..." : "Tạo tài khoản"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
