import { useEffect, useState } from "react";
import {
  createProduct,
  uploadProductImage,
} from "../../services/productservice";
import type { ProductCreateRequest } from "../../types/product.types";
import "./AddProductPage.css";

//
export function AddProductPage() {
  const [form, setForm] = useState<ProductCreateRequest>({
    code: "",
    name: "",
    description: "",
    category: "",
    price: 0,
    quantity: 0,
    unit: "",
    mainImageUrl: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "price" || name === "quantity" ? Number(value) : value,
    }));
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setPreviewUrl(null);
      return;
    }

    const localPreview = URL.createObjectURL(file);
    setPreviewUrl(localPreview);

    try {
      setIsUploading(true);
      const uploadedUrl = await uploadProductImage(file);
      setForm((prev) => ({
        ...prev,
        mainImageUrl: uploadedUrl,
      }));
      if (localPreview.startsWith("blob:")) {
        URL.revokeObjectURL(localPreview);
      }
      setPreviewUrl(uploadedUrl);
      setMessage("Tải ảnh thành công");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Tải ảnh thất bại";
      setError(message);
    } finally {
      setIsUploading(false);
    }
  };

  useEffect(() => {
    return () => {
      if (previewUrl?.startsWith("blob:")) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);
    setError(null);

    try {
      const result = await createProduct(form);
      setMessage(`Tạo sản phẩm thành công: ${result.name}`);
      setForm({
        code: "",
        name: "",
        description: "",
        category: "",
        price: 0,
        quantity: 0,
        unit: "",
        mainImageUrl: "",
      });
      setPreviewUrl(null);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Tạo sản phẩm thất bại";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="product-page">
      <div className="product-page__header">
        <div>
          <h1 className="product-page__title">Thêm sản phẩm mới</h1>
          <p className="product-page__subtitle">
            Tạo sản phẩm để quản lý tồn kho và hiển thị trên hệ thống.
          </p>
        </div>
      </div>

      <div className="product-card">
        <form onSubmit={handleSubmit} className="product-form">
          <div className="product-form__grid">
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
                <div>
                  <div>Ảnh đã upload, URL đã gán vào trường “Ảnh chính”.</div>
                  {isUploading && (
                    <div className="form-helper">Đang tải ảnh...</div>
                  )}
                </div>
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

          <div className="product-actions">
            <button
              type="submit"
              className="btn primary"
              disabled={isSubmitting || isUploading}
            >
              {isSubmitting ? "Đang lưu..." : "Tạo sản phẩm"}
            </button>
          </div>
        </form>

        {message && <div className="alert success">{message}</div>}
        {error && <div className="alert error">{error}</div>}
      </div>
    </div>
  );
}
