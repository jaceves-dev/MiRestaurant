export interface Product {
  id: number;
  name: string;
  price: number;
  image?: string;
  description?: string;
  sku?: string;
  isAvailable: boolean;
}

export interface ApiResponse {
  data: Product[];
}
