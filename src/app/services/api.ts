import { projectId, publicAnonKey } from '/utils/supabase/info';
import type { Product, ProductFormData, ProductListResponse } from '../types/product';

const BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-edfa748d`;

const headers = {
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${publicAnonKey}`,
};

export const productApi = {
  // Get all products with pagination, search, and sorting
  async getProducts(params: {
    page?: number;
    limit?: number;
    search?: string;
    sort?: string;
  }): Promise<ProductListResponse> {
    const queryParams = new URLSearchParams();
    if (params.page) queryParams.append('page', params.page.toString());
    if (params.limit) queryParams.append('limit', params.limit.toString());
    if (params.search) queryParams.append('search', params.search);
    if (params.sort) queryParams.append('sort', params.sort);

    const response = await fetch(`${BASE_URL}/products?${queryParams}`, {
      headers,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to fetch products');
    }

    return response.json();
  },

  // Get single product by ID
  async getProduct(id: number): Promise<Product> {
    const response = await fetch(`${BASE_URL}/products/${id}`, {
      headers,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to fetch product');
    }

    return response.json();
  },

  // Create a new product
  async createProduct(data: ProductFormData): Promise<Product> {
    const response = await fetch(`${BASE_URL}/products`, {
      method: 'POST',
      headers,
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to create product');
    }

    return response.json();
  },

  // Update an existing product
  async updateProduct(id: number, data: ProductFormData): Promise<Product> {
    const response = await fetch(`${BASE_URL}/products/${id}`, {
      method: 'PUT',
      headers,
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to update product');
    }

    return response.json();
  },

  // Delete a product
  async deleteProduct(id: number): Promise<void> {
    const response = await fetch(`${BASE_URL}/products/${id}`, {
      method: 'DELETE',
      headers,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to delete product');
    }
  },
};
