export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  isVip: boolean;
  avatar?: string;
  address?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
} 