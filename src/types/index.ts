export interface LoginResponse {
  token: string;
}

export interface Order {
  id: number;
  product: string;
  amount: number;
  orderDate: string;
}
