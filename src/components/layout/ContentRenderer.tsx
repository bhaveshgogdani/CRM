'use client';

import { useNavigation } from '@/contexts/NavigationContext';
import Clients from '@/components/crm/Clients';
import OrderList from '@/components/crm/OrderList';

export default function ContentRenderer() {
  const { activeSection } = useNavigation();

  switch (activeSection) {
    case 'clients':
      return <Clients />;
    case 'orders':
      return <OrderList />;
    case 'dashboard':
      return (
        <div className="flex-1 p-6 bg-white">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-4">Dashboard functionality coming soon...</p>
        </div>
      );
    case 'calendar':
      return (
        <div className="flex-1 p-6 bg-white">
          <h1 className="text-3xl font-bold text-gray-900">Calendar</h1>
          <p className="text-gray-600 mt-4">Calendar functionality coming soon...</p>
        </div>
      );
    case 'teams':
      return (
        <div className="flex-1 p-6 bg-white">
          <h1 className="text-3xl font-bold text-gray-900">Teams</h1>
          <p className="text-gray-600 mt-4">Teams functionality coming soon...</p>
        </div>
      );
    case 'transport':
      return (
        <div className="flex-1 p-6 bg-white">
          <h1 className="text-3xl font-bold text-gray-900">Transport</h1>
          <p className="text-gray-600 mt-4">Transport functionality coming soon...</p>
        </div>
      );
    case 'reports':
      return (
        <div className="flex-1 p-6 bg-white">
          <h1 className="text-3xl font-bold text-gray-900">Reports</h1>
          <p className="text-gray-600 mt-4">Reports functionality coming soon...</p>
        </div>
      );
    case 'settings':
      return (
        <div className="flex-1 p-6 bg-white">
          <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-600 mt-4">Settings functionality coming soon...</p>
        </div>
      );
    case 'logout':
      return (
        <div className="flex-1 p-6 bg-white">
          <h1 className="text-3xl font-bold text-gray-900">Logout</h1>
          <p className="text-gray-600 mt-4">Logout functionality coming soon...</p>
        </div>
      );
    default:
      return <Clients />;
  }
} 