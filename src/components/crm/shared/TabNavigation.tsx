'use client';

import { useState } from 'react';

const tabs = [
  { id: 'info', label: 'Info' },
  { id: 'orders', label: 'Orders' },
  { id: 'history', label: 'History' },
];

export default function TabNavigation() {
  const [activeTab, setActiveTab] = useState('info');

  return (
    <div className="border-gray-200 mb-6">
      <div className="flex space-x-1 custom_tab_navigation_class_css">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 font-medium rounded-t-lg transition-colors ${
                isActive
                  ? 'bg-gray-100 text-gray-800 border-b-2 border-blue-500'
                  : 'bg-white text-gray-600 hover:text-gray-800'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
} 