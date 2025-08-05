'use client';

import TabNavigation from './shared/TabNavigation';
import OrdersTable from './orders/OrdersTable';

export default function OrderList() {
  return (
    <div className="flex-1 p-6 bg-white">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Orders</h1>
      </div>

      {/* Tab Navigation */}
      <TabNavigation />

      {/* Orders Table */}
      <OrdersTable />
    </div>
  );
} 