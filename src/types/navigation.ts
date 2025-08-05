export type NavigationSection = 
  | 'dashboard'
  | 'clients'
  | 'orders'
  | 'calendar'
  | 'teams'
  | 'transport'
  | 'reports'
  | 'settings'
  | 'logout';

export interface NavigationItem {
  id: NavigationSection;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  path?: string;
  disabled?: boolean;
}

export interface NavigationContextType {
  activeSection: NavigationSection;
  setActiveSection: (section: NavigationSection) => void;
} 