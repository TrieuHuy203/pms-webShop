import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProducts } from "../../services/productservice";
import type { ProductListItem } from "../../types/product.types";
import "./AdminHomePage.css";

export function AdminHomePage() {
  const navigate = useNavigate();
  const [products, setProducts] = useState<ProductListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Load dashboard failed";
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const stats = useMemo(() => {
    const totalProducts = products.length;
    const activeProducts = products.filter((p) => p.isActive).length;
    const lowStock = products.filter((p) => p.quantity <= 5).length;
    const inventoryValue = products.reduce(
      (sum, p) => sum + p.price * p.quantity,
      0,
    );

    return { totalProducts, activeProducts, lowStock, inventoryValue };
  }, [products]);

  const recentProducts = useMemo(() => products.slice(0, 5), [products]);

  if (loading) {
    return <div className="admin-page">Đang tải dashboard...</div>;
  }

  if (error) {
    return <div className="admin-page error">{error}</div>;
  }

  return (
    <div className="admin-page">
      <div className="admin-header">
        <div>
          <h1>Dashboard quản trị</h1>
          <p>Tổng quan hoạt động hệ thống và sản phẩm</p>
        </div>
        <div className="admin-actions">
          <button
            type="button"
            onClick={() => navigate("/products/add")}
            className="primary"
          >
            Thêm sản phẩm
          </button>
          <button
            type="button"
            onClick={() => navigate("/products")}
            className="secondary"
          >
            Quản lý sản phẩm
          </button>
          <button
            type="button"
            onClick={() => navigate("/users")}
            className="ghost"
          >
            Quản lý người dùng
          </button>
          <button
            type="button"
            onClick={() => navigate("/logs")}
            className="ghost"
          >
            Xem user logs
          </button>
        </div>
      </div>
      <div className="admin-cards">
        <div className="card">
          <h3>Tổng sản phẩm</h3>
          <p className="value">{stats.totalProducts}</p>
          <span className="muted">Tất cả sản phẩm hiện có</span>
        </div>
        <div className="card">
          <h3>Sản phẩm hoạt động</h3>
          <p className="value">{stats.activeProducts}</p>
          <span className="muted">Đang hiển thị cho khách</span>
        </div>
        <div className="card">
          <h3>Sắp hết hàng</h3>
          <p className="value">{stats.lowStock}</p>
          <span className="muted">Tồn kho ≤ 5</span>
        </div>
        <div className="card">
          <h3>Giá trị tồn kho</h3>
          <p className="value">{stats.inventoryValue.toLocaleString()} VND</p>
          <span className="muted">Tổng giá trị ước tính</span>
        </div>
      </div>

      <div className="admin-grid">
        <section className="panel">
          <div className="panel-header">
            <h2>Sản phẩm gần đây</h2>
            <button type="button" onClick={() => navigate("/products")}>
              Xem tất cả
            </button>
          </div>
          {recentProducts.length === 0 ? (
            <p className="muted">Chưa có sản phẩm.</p>
          ) : (
            <ul className="product-list">
              {recentProducts.map((product) => (
                <li key={product.id}>
                  <div className="product-info">
                    {product.mainImageUrl ? (
                      <img src={product.mainImageUrl} alt={product.name} />
                    ) : (
                      <div className="placeholder" />
                    )}
                    <div>
                      <h4>{product.name}</h4>
                      <span className="muted">Mã: {product.code}</span>
                    </div>
                  </div>
                  <div className="product-meta">
                    <span>{product.price.toLocaleString()} VND</span>
                    <span>Tồn: {product.quantity}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="panel">
          <div className="panel-header">
            <h2>Quick actions</h2>
          </div>
          <div className="quick-actions">
            <button type="button" onClick={() => navigate("/products/add")}>
              Tạo sản phẩm mới
            </button>
            <button type="button" onClick={() => navigate("/products")}>
              Xem danh sách sản phẩm
            </button>
            <button
              type="button"
              onClick={() => navigate("/products?keyword=")}
              className="ghost"
            >
              Tìm kiếm sản phẩm
            </button>
          </div>
          <div className="note">
            <h3>Gợi ý</h3>
            <p>
              Hãy kiểm tra tồn kho thường xuyên và cập nhật hình ảnh để tăng
              chất lượng hiển thị sản phẩm.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
