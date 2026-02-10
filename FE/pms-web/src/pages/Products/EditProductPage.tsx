import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getProductById,
  updateProduct,
  uploadProductImage,
} from "../../services/productservice";
import type { ProductUpdateRequest } from "../../types/product.types";
import "./EditProductPage.css";

export function EditProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const productId = Number(id);

  const [form, setForm] = useState<ProductUpdateRequest>({
    code: "",
    name: "",
    description: "",
    category: "",
    price: 0,
    quantity: 0,
    unit: "",
    mainImageUrl: "",
    isActive: true,
  });

  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getProductById(productId);
        setForm({
          code: data.code,
          name: data.name,
          description: data.description ?? "",
          category: data.category ?? "",
          price: data.price,
          quantity: data.quantity,
          unit: data.unit ?? "",
          mainImageUrl: data.mainImageUrl ?? "",
          isActive: data.isActive,
        });
        setPreviewUrl(data.mainImageUrl ?? null);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Load product failed";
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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value, type, checked } = e.target as HTMLInputElement;
    setForm((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : name === "price" || name === "quantity"
            ? Number(value)
            : value,
    }));
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const localPreview = URL.createObjectURL(file);
    setPreviewUrl(localPreview);

    try {
      setIsUploading(true);
      const uploadedUrl = await uploadProductImage(file);
      setForm((prev) => ({
        ...prev,
        mainImageUrl: uploadedUrl,
      }));
      if (localPreview.startsWith("blob:")) URL.revokeObjectURL(localPreview);
      setPreviewUrl(uploadedUrl);
      setMessage("Tải ảnh thành công");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Tải ảnh thất bại";
      setError(message);
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSaving(true);
    setMessage(null);
    setError(null);

    try {
      await updateProduct(productId, form);
      setMessage("Cập nhật thành công");
      navigate("/products");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Cập nhật thất bại";
      setError(message);
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) return <p>Đang tải...</p>;
  if (error) return <p style={{ color: "crimson" }}>{error}</p>;

  return (
    <div className="edit-page">
      <div className="edit-card">
        <div className="edit-header">
          <h1 className="edit-title">Sửa sản phẩm</h1>
          <p className="edit-subtitle">
            Cập nhật thông tin sản phẩm để quản lý chính xác.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="edit-form">
          <div className="edit-grid">
            <div className="form-field">
              <label>Mã sản phẩm</label>
              <input
                name="code"
                value={form.code}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-field">
              <label>Tên sản phẩm</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-field">
              <label>Danh mục</label>
              <input
                name="category"
                value={form.category ?? ""}
                onChange={handleChange}
              />
            </div>
            <div className="form-field">
              <label>Đơn vị</label>
              <input
                name="unit"
                value={form.unit ?? ""}
                onChange={handleChange}
              />
            </div>
            <div className="form-field">
              <label>Giá</label>
              <input
                name="price"
                type="number"
                min="0"
                value={form.price}
                onChange={handleChange}
              />
            </div>
            <div className="form-field">
              <label>Số lượng</label>
              <input
                name="quantity"
                type="number"
                min="0"
                value={form.quantity}
                onChange={handleChange}
              />
            </div>
            <div className="form-field">
              <label>Ảnh chính (URL)</label>
              <input
                name="mainImageUrl"
                value={form.mainImageUrl ?? ""}
                onChange={handleChange}
              />
              <span className="form-helper">
                Có thể nhập URL hoặc chọn ảnh để upload.
              </span>
            </div>
          </div>

          <div className="image-upload">
            <strong>Tải ảnh sản phẩm</strong>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              disabled={isUploading}
            />
            {previewUrl && (
              <div className="image-preview">
                <img src={previewUrl} alt="Preview" />
              </div>
            )}
          </div>

          <div className="form-field">
            <label>Mô tả</label>
            <textarea
              name="description"
              value={form.description ?? ""}
              onChange={handleChange}
              rows={4}
            />
          </div>
          <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <input
              type="checkbox"
              name="isActive"
              checked={form.isActive}
              onChange={handleChange}
            />
            Hoạt động
          </label>

          <div className="actions">
            <button
              type="submit"
              className="btn primary"
              disabled={isSaving || isUploading}
            >
              {isSaving ? "Đang lưu..." : "Cập nhật"}
            </button>
          </div>
        </form>

        {message && <div className="alert success">{message}</div>}
        {error && <div className="alert error">{error}</div>}
      </div>
    </div>
  );
}
