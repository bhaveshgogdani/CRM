export type OrderStatus = 'pending' | 'in-progress' | 'completed' | 'cancelled';

export interface Order {
  id: string;
  clientId: string;
  clientName: string;
  amount: number;
  currency: string;
  status: OrderStatus;
  date: Date;
  description?: string;
  fromAddress?: string;
  toAddress?: string;
  createdAt: Date;
  updatedAt: Date;
} 