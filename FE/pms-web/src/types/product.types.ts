export interface ProductCreateRequest {
  code: string;
  name: string;
  description?: string;
  category?: string;
  price: number;
  quantity: number;
  unit?: string;
  mainImageUrl?: string;
}

export interface ProductUpdateRequest {
  code: string;
  name: string;
  description?: string;
  category?: string;
  price: number;
  quantity: number;
  unit?: string;
  mainImageUrl?: string;
  isActive: boolean;
}

export interface ProductResponse {
  id: number;
  code: string;
  name: string;
  description?: string;
  category?: string;
  price: number;
  quantity: number;
  unit?: string;
  mainImageUrl?: string;
  isActive: boolean;
}

export interface ProductListItem {
  id: number;
  code: string;
  name: string;
  price: number;
  quantity: number;
  mainImageUrl?: string;
  isActive: boolean;
}