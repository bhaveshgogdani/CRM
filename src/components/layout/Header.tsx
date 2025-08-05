'use client';

import { Search, Bell, User} from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { APP_NAME } from '@/lib/constants';

export default function Header() {
  return (
    <div className="bg-white custom_background_class_css">
      {/* Top Header Section */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
        {/* Left Side - App Title and Search */}
        <div className="flex items-center space-x-6">
          <h1 className="text-2xl font-bold text-gray-900 custom_h1_class_css">{APP_NAME}</h1>
        </div>

        {/* Right Side - User Icons */}
        <div className="flex items-center space-x-4">
          <div className="relative custom_header_search_input_div_class_css">
            <Input
              type="text"
              placeholder="Search..."
              className="w-64"
              leftIcon={<Search className="w-4 h-4 text-gray-400" />}
            />
          </div>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors custom_header_button_class_css">
            <Bell className="w-5 h-5 text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors custom_header_button_class_css">
            <User className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>
    </div>
  );
} 