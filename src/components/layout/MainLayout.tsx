'use client';

import Header from './Header';
import Sidebar from './Sidebar';
import ContentRenderer from './ContentRenderer';

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header */}
      <Header />
      
      <div className="flex flex-1">
        {/* Sidebar always visible */}
        <Sidebar />
        <div className="flex-1 flex flex-col bg-white custom_profile_background_class_css">
          <main className="flex-1">
            <ContentRenderer />
          </main>
        </div>
      </div>
    </div>
  );
} 