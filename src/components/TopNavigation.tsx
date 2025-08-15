import React from 'react';
import { Bell, Search, User, LogOut, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';

interface TopNavigationProps {
  sidebarCollapsed: boolean;
}

export const TopNavigation: React.FC<TopNavigationProps> = ({ sidebarCollapsed }) => {
  const notificationCount = 5; // Mock notification count

  return (
    <header className={cn(
      'nav-gold h-16 fixed top-0 right-0 z-40 transition-all duration-300 ease-in-out',
      sidebarCollapsed ? 'left-16' : 'left-64'
    )}>
      <div className="h-full px-6 flex items-center justify-between">
        {/* Left Section - Page Title */}
        <div className="flex items-center space-x-4">
          <div>
            <h1 className="font-heading font-semibold text-xl text-nav-foreground">
              NGO Admin Dashboard
            </h1>
            <p className="text-sm text-nav-foreground/80">
              Welcome back, Admin
            </p>
          </div>
        </div>

        {/* Right Section - Actions */}
        <div className="flex items-center space-x-4">
          {/* Global Search */}
          <div className="hidden md:flex items-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-nav-foreground/60 h-4 w-4" />
              <input
                type="text"
                placeholder="Global search..."
                className="pl-10 pr-4 py-2 w-64 bg-nav-foreground/10 text-nav-foreground placeholder:text-nav-foreground/60 border border-nav-foreground/20 rounded-md focus:outline-none focus:ring-2 focus:ring-nav-foreground/30 focus:border-transparent"
              />
            </div>
          </div>

          {/* Notifications */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="relative text-nav-foreground hover:bg-nav-foreground/10"
              >
                <Bell className="h-5 w-5" />
                {notificationCount > 0 && (
                  <Badge
                    variant="destructive"
                    className="absolute -top-1 -right-1 h-5 w-5 text-xs p-0 flex items-center justify-center"
                  >
                    {notificationCount}
                  </Badge>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <div className="p-3 border-b border-border">
                <h3 className="font-medium text-sm">Recent Notifications</h3>
              </div>
              <div className="max-h-64 overflow-y-auto">
                {[1, 2, 3, 4, 5].map((item) => (
                  <DropdownMenuItem key={item} className="p-3 cursor-pointer">
                    <div className="flex flex-col space-y-1">
                      <span className="text-sm font-medium">
                        New verification request #{item}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        2 minutes ago
                      </span>
                    </div>
                  </DropdownMenuItem>
                ))}
              </div>
              <div className="p-2 border-t border-border">
                <Button variant="ghost" className="w-full text-sm">
                  View all notifications
                </Button>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Profile Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="flex items-center space-x-2 text-nav-foreground hover:bg-nav-foreground/10"
              >
                <div className="w-8 h-8 rounded-full bg-nav-foreground/20 flex items-center justify-center">
                  <User className="h-4 w-4" />
                </div>
                <div className="hidden md:flex flex-col items-start">
                  <span className="text-sm font-medium">Admin User</span>
                  <span className="text-xs text-nav-foreground/80">Administrator</span>
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <div className="p-3 border-b border-border">
                <div className="flex flex-col space-y-1">
                  <span className="text-sm font-medium">Admin User</span>
                  <span className="text-xs text-muted-foreground">admin@ngo.org</span>
                </div>
              </div>
              <DropdownMenuItem className="cursor-pointer">
                <User className="mr-2 h-4 w-4" />
                <span>Profile</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                <Settings className="mr-2 h-4 w-4" />
                <span>Settings</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="cursor-pointer text-destructive">
                <LogOut className="mr-2 h-4 w-4" />
                <span>Logout</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}