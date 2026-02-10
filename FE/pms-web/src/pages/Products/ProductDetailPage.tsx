import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../../services/productservice";
import type { ProductResponse } from "../../types/product.types";
import "./ProductDetailPage.css";

export function ProductDetailPage() {
  const { id } = useParams();
  const productId = Number(id);

  const [product, setProduct] = useState<ProductResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getProductById(productId);
        setProduct(data);
      } catch (err) {
        const message = err instanceof Error ? err.message : "Load product failed";
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    if (!Number.isNaN(productId)) {
      load();
    } else {
      setError("Invalid product id");
      setLoading(false);
    }
  }, [productId]);

  if (loading) return <p>Đang tải...</p>;
  if (error) return <p style={{ color: "crimson" }}>{error}</p>;
  if (!product) return <p>Không tìm thấy sản phẩm.</p>;

  return (
    <div className="detail-page">
      <div className="detail-card">
        <div className="detail-header">
          <h1>Chi tiết sản phẩm</h1>
          <p>Thông tin chi tiết để kiểm tra và đối soát.</p>
        </div>
        <div className="detail-body">
          {product.mainImageUrl ? (
            <img src={product.mainImageUrl} alt={product.name} />
          ) : (
            <img src="https://via.placeholder.com/220" alt="Placeholder" />
          )}
          <div className="detail-info">
            <div><strong>Mã:</strong> {product.code}</div>
            <div><strong>Tên:</strong> {product.name}</div>
            <div><strong>Danh mục:</strong> {product.category || "—"}</div>
            <div><strong>Giá:</strong> {product.price.toLocaleString()}</div>
            <div><strong>Tồn kho:</strong> {product.quantity}</div>
            <div><strong>Đơn vị:</strong> {product.unit || "—"}</div>
            <div><strong>Trạng thái:</strong> {product.isActive ? "Active" : "Inactive"}</div>
            <div><strong>Mô tả:</strong> {product.description || "—"}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
