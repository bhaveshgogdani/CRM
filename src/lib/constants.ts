export const APP_NAME = 'Mover CRM';

export const CURRENCY = '₪';

export const ORDER_STATUSES = {
  PENDING: 'pending',
  IN_PROGRESS: 'in-progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled'
} as const;

export const ORDER_STATUS_LABELS = {
  [ORDER_STATUSES.PENDING]: 'Pending',
  [ORDER_STATUSES.IN_PROGRESS]: 'In Progress',
  [ORDER_STATUSES.COMPLETED]: 'Completed',
  [ORDER_STATUSES.CANCELLED]: 'Cancelled'
} as const;

export const ORDER_STATUS_COLORS = {
  [ORDER_STATUSES.PENDING]: 'bg-yellow-100 text-yellow-800',
  [ORDER_STATUSES.IN_PROGRESS]: 'bg-red-100 text-red-800',
  [ORDER_STATUSES.COMPLETED]: 'bg-green-100 text-green-800',
  [ORDER_STATUSES.CANCELLED]: 'bg-gray-100 text-gray-800'
} as const;

export const SIDEBAR_COLORS = {
  BACKGROUND: '#2C3A4D',
  ACTIVE: '#4f93cf',
  TEXT: 'white'
} as const; 