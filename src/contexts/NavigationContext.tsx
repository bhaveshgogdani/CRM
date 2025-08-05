'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { NavigationContextType, NavigationSection } from '@/types/navigation';

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export { NavigationContext };

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [activeSection, setActiveSection] = useState<NavigationSection>('clients');

  return (
    <NavigationContext.Provider value={{ activeSection, setActiveSection }}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (context === undefined) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
} 