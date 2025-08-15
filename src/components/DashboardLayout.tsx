import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { TopNavigation } from './TopNavigation';
import { cn } from '@/lib/utils';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar collapsed={sidebarCollapsed} setCollapsed={setSidebarCollapsed} />
      <TopNavigation sidebarCollapsed={sidebarCollapsed} />
      
      <main className={cn(
        'transition-all duration-300 ease-in-out pt-16',
        sidebarCollapsed ? 'ml-16' : 'ml-64'
      )}>
        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
  );
};