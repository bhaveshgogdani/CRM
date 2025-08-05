'use client';

import {
  LayoutDashboard,
  Users,
  Package,
  Calendar,
  UserCheck,
  Truck,
  BarChart3,
  Settings,
  LogOut
} from 'lucide-react';
import { useNavigation } from '@/contexts/NavigationContext';
import { SIDEBAR_COLORS } from '@/lib/constants';
import type { NavigationItem } from '@/types/navigation';

const navigationItems: NavigationItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'clients', label: 'Clients', icon: Users },
  { id: 'orders', label: 'Orders', icon: Package },
  { id: 'calendar', label: 'Calendar', icon: Calendar },
  { id: 'teams', label: 'Teams', icon: UserCheck },
  { id: 'transport', label: 'Transport', icon: Truck },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
  { id: 'logout', label: 'Logout', icon: LogOut },
];

export default function Sidebar() {
  const { activeSection, setActiveSection } = useNavigation();

  return (
    <aside className="w-56 min-h-screen flex flex-col custom_sidebar_class_css" style={{ backgroundColor: SIDEBAR_COLORS.BACKGROUND }}>
      {/* Blue header */}
      <nav className="flex-1 py-4 flex flex-col gap-1">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`flex items-center w-full px-5 py-3 rounded-lg text-left gap-3 transition-all duration-200 ease-in-out ${isActive ? 'active-sidebar-item' : ''}`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-base">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
} 