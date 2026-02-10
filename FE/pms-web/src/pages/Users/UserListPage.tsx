import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { deleteUser, getUsers } from "../../services/userservice";
import type { UserListItem } from "../../types/user.types";
import "./UserListPage.css";

export function UserListPage() {
  const navigate = useNavigate();
  const [users, setUsers] = useState<UserListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [keyword, setKeyword] = useState("");

  const loadUsers = async (search?: string) => {
    try {
      const data = await getUsers(search);
      setUsers(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Load users failed";
      setError(message);
    }
  };

  useEffect(() => {
    const load = async () => {
      try {
        await loadUsers();
      } catch (err) {
        const message = err instanceof Error ? err.message : "Load users failed";
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  if (loading) return <p>Đang tải...</p>;
  if (error) return <p style={{ color: "crimson" }}>{error}</p>;

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm("Bạn chắc chắn muốn xóa user này?");
    if (!confirmed) return;

    try {
      await deleteUser(id);
      await loadUsers(keyword);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Delete user failed";
      setError(message);
    }
  };

  return (
    <div className="user-page">
      <div className="user-card">
        <div className="user-header">
          <div>
            <h1 className="user-title">Quản lý người dùng</h1>
            <p className="user-subtitle">Theo dõi tài khoản và trạng thái hoạt động.</p>
          </div>
          <div className="user-actions">
            <button type="button" className="btn primary" onClick={() => navigate("/users/create")}>
              Thêm user
            </button>
            <button type="button" className="btn secondary" onClick={() => navigate("/admin")}>
              Về Dashboard
            </button>
          </div>
        </div>

        <div className="search-bar">
          <input
            className="search-input"
            placeholder="Tìm theo username, email, tên"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
          <button type="button" className="btn secondary" onClick={() => loadUsers(keyword)}>
            Tìm kiếm
          </button>
          <button type="button" className="btn secondary" onClick={() => { setKeyword(""); loadUsers(""); }}>
            Reset
          </button>
        </div>

        <div className="table-wrapper">
          <table className="user-table">
            <thead>
              <tr>
                <th>Username</th>
                <th>Email</th>
                <th>Họ tên</th>
                <th>SĐT</th>
                <th>Ngày tạo</th>
                <th style={{ textAlign: "center" }}>Trạng thái</th>
                <th style={{ textAlign: "center" }}>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>{u.userName}</td>
                  <td>{u.email}</td>
                  <td>{u.fullName}</td>
                  <td>{u.phoneNumber || "—"}</td>
                  <td>{new Date(u.createdDate).toLocaleDateString()}</td>
                  <td style={{ textAlign: "center" }}>
                    <span className={`badge ${u.isActive ? "active" : "inactive"}`}>
                      {u.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td style={{ textAlign: "center" }}>
                    <Link to={`/users/${u.id}`} className="link-btn">Xem</Link>
                    {" | "}
                    <Link to={`/users/edit/${u.id}`} className="link-btn">Sửa</Link>
                    {" | "}
                    <button type="button" className="danger-btn" onClick={() => handleDelete(u.id)}>
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
