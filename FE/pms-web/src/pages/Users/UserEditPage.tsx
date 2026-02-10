import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getUserById, updateUser } from "../../services/userservice";
import type { UserUpdateRequest } from "../../types/user.types";
import "./UserEditPage.css";

export function UserEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const userId = Number(id);

  const [form, setForm] = useState<UserUpdateRequest>({
    userName: "",
    email: "",
    fullName: "",
    phoneNumber: "",
    isActive: true,
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getUserById(userId);
        setForm({
          userName: data.userName,
          email: data.email,
          fullName: data.fullName,
          phoneNumber: data.phoneNumber ?? "",
          isActive: data.isActive,
        });
      } catch (err) {
        const message = err instanceof Error ? err.message : "Load user failed";
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    if (!Number.isNaN(userId)) {
      load();
    } else {
      setError("Invalid user id");
      setLoading(false);
    }
  }, [userId]);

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
      await updateUser(userId, form);
      navigate("/users");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Update user failed";
      setError(message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p>Đang tải...</p>;
  if (error) return <p style={{ color: "crimson" }}>{error}</p>;

  return (
    <div className="user-edit-page">
      <div className="user-edit-card">
        <div className="user-edit-header">
          <div>
            <h1>Sửa người dùng</h1>
            <p>Cập nhật thông tin và trạng thái tài khoản.</p>
          </div>
          <button type="button" className="btn secondary" onClick={() => navigate("/users")}>
            Quay lại
          </button>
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
          <label className="toggle">
            <input type="checkbox" name="isActive" checked={form.isActive} onChange={handleChange} />
            <span>Hoạt động</span>
          </label>

          <div className="actions">
            <button type="submit" className="btn primary" disabled={saving}>
              {saving ? "Đang lưu..." : "Cập nhật"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
