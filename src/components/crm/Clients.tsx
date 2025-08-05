'use client';

import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import ClientCard from './clients/ClientCard';
import TabNavigation from './shared/TabNavigation';
import OrdersTable from './orders/OrdersTable';
import '../../app/globals.css';


export default function Clients() {
  return (
    <div className="flex-1 p-6 bg-white">
      {/* Page Header */}
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Client Card</h1>
        <div className="flex items-center justify-end px-6 py-3 border-gray-200">
          <div className="flex items-center space-x-3">
            <Button variant="primary" size="sm" className="custom_client_card_back_button_class_css">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to List
            </Button>
          </div>
        </div>
      </div>

      {/* Client Card */}
      <ClientCard />

      {/* Tab Navigation */}
      <TabNavigation />

      {/* Orders Table */}
      <OrdersTable />
    </div>
  );
} 