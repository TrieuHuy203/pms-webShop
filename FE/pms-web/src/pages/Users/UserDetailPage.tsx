import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getUserById } from "../../services/userservice";
import type { UserDetail } from "../../types/user.types";
import "./UserDetailPage.css";

export function UserDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const userId = Number(id);

  const [user, setUser] = useState<UserDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getUserById(userId);
        setUser(data);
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

  if (loading) return <p>Đang tải...</p>;
  if (error) return <p style={{ color: "crimson" }}>{error}</p>;
  if (!user) return <p>Không tìm thấy user.</p>;

  return (
    <div className="user-detail-page">
      <div className="user-detail-card">
        <div className="user-detail-header">
          <div>
            <h1>Chi tiết người dùng</h1>
            <p>Thông tin tài khoản và trạng thái hoạt động.</p>
          </div>
          <button type="button" className="btn secondary" onClick={() => navigate("/users")}>
            Quay lại
          </button>
        </div>
        <div className="user-detail-body">
          <div><strong>Username:</strong> {user.userName}</div>
          <div><strong>Email:</strong> {user.email}</div>
          <div><strong>Họ tên:</strong> {user.fullName}</div>
          <div><strong>SĐT:</strong> {user.phoneNumber || "—"}</div>
          <div><strong>Trạng thái:</strong> {user.isActive ? "Active" : "Inactive"}</div>
          <div><strong>Ngày tạo:</strong> {new Date(user.createdDate).toLocaleString()}</div>
          <div><strong>Cập nhật:</strong> {user.lastModifiedDate ? new Date(user.lastModifiedDate).toLocaleString() : "—"}</div>
        </div>
      </div>
    </div>
  );
}
