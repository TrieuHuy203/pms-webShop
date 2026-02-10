import type {
  ProductCreateRequest,
  ProductListItem,
  ProductResponse,
  ProductUpdateRequest,
} from "../types/product.types";

const API_URL = "http://localhost:5197/api/products"; // chỉnh lại nếu BE khác port

export async function createProduct(
  data: ProductCreateRequest,
): Promise<ProductResponse> {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Create product failed");
  }

  return res.json();
}

export async function getProducts(keyword?: string): Promise<ProductListItem[]> {
  const url = keyword ? `${API_URL}?keyword=${encodeURIComponent(keyword)}` : API_URL;
  const res = await fetch(url, {
    method: "GET",
  });

  if (!res.ok) {
    const errorText = await res.text();
    try {
      const errorJson = JSON.parse(errorText);
      throw new Error(errorJson.message || "Get products failed");
    } catch {
      throw new Error(errorText || "Get products failed");
    }
  }

  return res.json();
}

export async function getProductById(id: number): Promise<ProductResponse> {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "GET",
  });

  if (!res.ok) {
    const errorText = await res.text();
    try {
      const errorJson = JSON.parse(errorText);
      throw new Error(errorJson.message || "Get product failed");
    } catch {
      throw new Error(errorText || "Get product failed");
    }
  }

  return res.json();
}

export async function updateProduct(
  id: number,
  data: ProductUpdateRequest,
): Promise<ProductResponse> {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const errorText = await res.text();
    try {
      const errorJson = JSON.parse(errorText);
      throw new Error(errorJson.message || "Update product failed");
    } catch {
      throw new Error(errorText || "Update product failed");
    }
  }

  return res.json();
}

export async function deleteProduct(id: number): Promise<void> {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    const errorText = await res.text();
    try {
      const errorJson = JSON.parse(errorText);
      throw new Error(errorJson.message || "Delete product failed");
    } catch {
      throw new Error(errorText || "Delete product failed");
    }
  }
}

export async function uploadProductImage(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`${API_URL}/upload-image`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const errorText = await res.text();
    try {
      const errorJson = JSON.parse(errorText);
      throw new Error(errorJson.message || "Upload image failed");
    } catch {
      throw new Error(errorText || "Upload image failed");
    }
  }

  const successText = await res.text();
  try {
    const data = JSON.parse(successText);
    return data.url as string;
  } catch {
    throw new Error("Upload image failed: invalid response");
  }
}
