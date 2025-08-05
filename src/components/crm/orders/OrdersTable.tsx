'use client';

import { StatusBadge } from '@/components/ui/StatusBadge';
import { formatCurrency, formatDate } from '@/lib/utils';
import type { Order } from '@/types/order';

const orders: Order[] = [
  {
    id: '32845',
    clientId: '1',
    clientName: 'Anna Cohen',
    amount: 2500,
    currency: '₪',
    status: 'in-progress',
    date: new Date('2025-04-14'),
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '31792',
    clientId: '1',
    clientName: 'Anna Cohen',
    amount: 1800,
    currency: '₪',
    status: 'completed',
    date: new Date('2025-04-10'),
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '30487',
    clientId: '1',
    clientName: 'Anna Cohen',
    amount: 3200,
    currency: '₪',
    status: 'completed',
    date: new Date('2025-04-05'),
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '29654',
    clientId: '1',
    clientName: 'Anna Cohen',
    amount: 1500,
    currency: '₪',
    status: 'completed',
    date: new Date('2025-04-01'),
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

export default function OrdersTable() {
  return (
    <div className="bg-white rounded-lg overflow-hidden border-gray-200">
      <table className="w-full custom_orders_table_class_css">
        <thead className="bg-gray-50 custom_orders_table_classthead__css">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">
              NUMBER
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">
              DATE
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">
              AMOUNT
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">
              STATUS
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {orders.map((order, index) => (
            <tr key={order.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 ">
                #{order.id}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {formatDate(order.date)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {formatCurrency(order.amount, order.currency)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <StatusBadge status={order.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
} 