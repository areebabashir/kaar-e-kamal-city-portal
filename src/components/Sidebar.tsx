import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  ClipboardCheck,
  Settings,
  DollarSign,
  UserPlus,
  Users,
  Briefcase,
  UtensilsCrossed,
  Moon,
  Home,
  Droplet,
  Search,
  ChevronLeft,
  BarChart3
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

const menuItems = [
  { id: 'dashboard', title: 'Dashboard', icon: BarChart3, path: '/' },
  { id: 'verification', title: 'Verification Records', icon: ClipboardCheck, path: '/verification' },
  { id: 'operational', title: 'Operational Records', icon: Settings, path: '/operational' },
  { id: 'finance', title: 'Finance Records', icon: DollarSign, path: '/finance' },
  { id: 'induction', title: 'Induction Records', icon: UserPlus, path: '/induction' },
  { id: 'team', title: 'Team Records', icon: Users, path: '/team' },
  { id: 'rozgar', title: 'Rozgar Drive', icon: Briefcase, path: '/rozgar' },
  { id: 'food', title: 'Food Drive', icon: UtensilsCrossed, path: '/food' },
  { id: 'aftar', title: 'Aftar Drive', icon: Moon, path: '/aftar' },
  { id: 'family', title: 'Family Data', icon: Home, path: '/family' },
  { id: 'blood', title: 'Blood Cases', icon: Droplet, path: '/blood' },
];

export const Sidebar: React.FC<SidebarProps> = ({ collapsed, setCollapsed }) => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className={cn(
      'sidebar-ngo h-screen fixed left-0 top-0 z-50 transition-all duration-300 ease-in-out',
      collapsed ? 'w-16' : 'w-64'
    )}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
        {!collapsed && (
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">NGO</span>
            </div>
            <span className="font-heading font-semibold text-lg">Dashboard</span>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCollapsed(!collapsed)}
          className="text-sidebar-foreground hover:text-primary hover:bg-sidebar-accent"
        >
          <ChevronLeft className={cn(
            'h-4 w-4 transition-transform duration-200',
            collapsed && 'rotate-180'
          )} />
        </Button>
      </div>

      {/* Search Bar */}
      {!collapsed && (
        <div className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-sidebar-foreground/60 h-4 w-4" />
            <input
              type="text"
              placeholder="Search records..."
              className="w-full pl-10 pr-4 py-2 bg-sidebar-accent text-sidebar-foreground placeholder:text-sidebar-foreground/60 border border-sidebar-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>
      )}

      {/* Navigation Menu */}
      <nav className="px-2 py-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          
          return (
            <NavLink
              key={item.id}
              to={item.path}
              className={cn(
                'flex items-center px-3 py-2 rounded-lg transition-all duration-200 group',
                'text-sidebar-foreground hover:bg-primary hover:text-primary-foreground',
                active && 'bg-primary text-primary-foreground shadow-lg'
              )}
            >
              <Icon className={cn(
                'h-5 w-5 flex-shrink-0',
                collapsed ? 'mx-auto' : 'mr-3'
              )} />
              {!collapsed && (
                <span className="font-medium text-sm truncate">{item.title}</span>
              )}
              {collapsed && (
                <div className="absolute left-16 bg-card border border-card-border px-2 py-1 rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50">
                  <span className="text-sm font-medium text-card-foreground whitespace-nowrap">
                    {item.title}
                  </span>
                </div>
              )}
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
};