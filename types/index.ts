export interface Sale {
  id: string;
  product: string;
  value: number;
  quantity: number;
  date: string;
  createdAt: number;
}

export interface SaleFormData {
  product: string;
  value: string;
  quantity: string;
  date: string;
}
