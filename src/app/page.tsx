import MainLayout from '@/components/layout/MainLayout';
import { NavigationProvider } from '@/contexts/NavigationContext';
import ClientOnly from '@/components/ui/ClientOnly';

export default function Home() {
  return (
    <ClientOnly>
      <NavigationProvider>
        <MainLayout />
      </NavigationProvider>
    </ClientOnly>
  );
}
