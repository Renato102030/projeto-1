import { Product } from './product.model';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  userEmail: string;
  items: CartItem[];
  total: number;
  status: 'em_separacao' | 'enviado' | 'entregue' | 'cancelado';
  createdAt: Date;
  updatedAt: Date;
}

export type OrderStatus = 'em_separacao' | 'enviado' | 'entregue' | 'cancelado';

export const ORDER_STATUS: { value: OrderStatus; label: string }[] = [
  { value: 'em_separacao', label: 'Em Separação' },
  { value: 'enviado', label: 'Enviado' },
  { value: 'entregue', label: 'Entregue' },
  { value: 'cancelado', label: 'Cancelado' }
];
