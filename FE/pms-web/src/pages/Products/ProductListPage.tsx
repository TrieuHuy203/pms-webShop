import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { deleteProduct, getProducts } from "../../services/productservice";
import type { ProductListItem } from "../../types/product.types";
import "./ProductListPage.css";

export function ProductListPage() {
  const [products, setProducts] = useState<ProductListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [keyword, setKeyword] = useState("");
  const navigate = useNavigate();

  const loadProducts = async (search?: string) => {
    try {
      const data = await getProducts(search);
      setProducts(data);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Load products failed";
      setError(message);
    }
  };

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm("Bạn chắc chắn muốn xóa sản phẩm này?");
    if (!confirmed) return;

    try {
      await deleteProduct(id);
      await loadProducts();
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Delete product failed";
      setError(message);
    }
  };

  useEffect(() => {
    const load = async () => {
      try {
        await loadProducts();
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Load products failed";
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  if (loading) return <p>Đang tải...</p>;
  if (error) return <p style={{ color: "crimson" }}>{error}</p>;

  return (
    <div className="list-page">
      <div className="list-card">
        <div className="list-header">
          <div>
            <h1 className="list-title">Quản lý sản phẩm</h1>
            <p className="list-subtitle">
              Theo dõi tồn kho và cập nhật thông tin sản phẩm.
            </p>
          </div>
          <div className="list-actions">
            <button
              type="button"
              className="btn primary"
              onClick={() => navigate("/products/add")}
            >
              Thêm sản phẩm
            </button>
            <button
              type="button"
              className="btn secondary"
              onClick={() => navigate("/admin")}
            >
              Về Dashboard
            </button>
          </div>
        </div>

        <div className="search-bar">
          <input
            className="search-input"
            placeholder="Tìm theo mã, tên, danh mục"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
          <button
            type="button"
            className="btn secondary"
            onClick={() => loadProducts(keyword)}
          >
            Tìm kiếm
          </button>
          <button
            type="button"
            className="btn secondary"
            onClick={() => {
              setKeyword("");
              loadProducts("");
            }}
          >
            Reset
          </button>
        </div>

        <div className="table-wrapper">
          <table className="product-table">
            <thead>
              <tr>
                <th>Ảnh</th>
                <th>Mã</th>
                <th>Tên</th>
                <th style={{ textAlign: "right" }}>Giá</th>
                <th style={{ textAlign: "right" }}>Tồn kho</th>
                <th style={{ textAlign: "center" }}>Trạng thái</th>
                <th style={{ textAlign: "center" }}>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id}>
                  <td>
                    {p.mainImageUrl ? (
                      <img
                        src={p.mainImageUrl}
                        alt={p.name}
                        className="product-img"
                      />
                    ) : (
                      <span>—</span>
                    )}
                  </td>
                  <td>{p.code}</td>
                  <td>{p.name}</td>
                  <td style={{ textAlign: "right" }}>
                    {p.price.toLocaleString()}
                  </td>
                  <td style={{ textAlign: "right" }}>{p.quantity}</td>
                  <td style={{ textAlign: "center" }}>
                    <span
                      className={`badge ${p.isActive ? "active" : "inactive"}`}
                    >
                      {p.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td style={{ textAlign: "center" }}>
                    <Link className="link-btn" to={`/products/${p.id}`}>
                      Xem
                    </Link>
                    {" | "}
                    <Link className="link-btn" to={`/products/edit/${p.id}`}>
                      Sửa
                    </Link>
                    {" | "}
                    <button
                      type="button"
                      className="danger-btn"
                      onClick={() => handleDelete(p.id)}
                    >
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
