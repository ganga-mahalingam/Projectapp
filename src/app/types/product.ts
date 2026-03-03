export interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  created_at: string;
}

export interface ProductFormData {
  name: string;
  price: number;
  stock: number;
}

export interface ProductListResponse {
  products: Product[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
