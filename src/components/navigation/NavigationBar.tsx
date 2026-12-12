
import React, { useState } from 'react';
import { Bell, User, LogOut, Users, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/hooks/useAuth';
import { useNavigate } from 'react-router-dom';

const NavigationBar = () => {
  const { user, logout, switchUser, allUsers } = useAuth();
  const navigate = useNavigate();
  const [showUserSwitcher, setShowUserSwitcher] = useState(false);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSwitchUser = (userId: string) => {
    switchUser(userId);
    setShowUserSwitcher(false);
    
    // Navigate based on user role
    const newUser = allUsers.find(u => u.id === userId);
    if (newUser) {
      switch (newUser.role) {
        case 'system-admin':
          navigate('/admin');
          break;
        case 'private':
          navigate('/rami');
          break;
        case 'contractor':
          navigate('/contractor');
          break;
        case 'lawyer':
          navigate('/lawyer');
          break;
        case 'bank':
          navigate('/bank');
          break;
        default:
          navigate('/');
      }
    }
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and App Name */}
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">ר</span>
              </div>
              <h1 className="mr-3 text-xl font-bold text-gray-900">
                מערכת טוקניזציה רמ"י
              </h1>
            </div>
          </div>

          {/* Right side - User actions */}
          <div className="flex items-center space-x-4">
            {/* Notifications */}
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="h-5 w-5" />
                  {user.unreadNotifications > 0 && (
                    <Badge 
                      variant="destructive" 
                      className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
                    >
                      {user.unreadNotifications}
                    </Badge>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80" align="end">
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">התראות אחרונות</h4>
                  {user.notifications.length > 0 ? (
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {user.notifications.slice(0, 5).map((notification) => (
                        <div
                          key={notification.id}
                          className={`p-3 rounded-lg border ${
                            notification.isRead ? 'bg-gray-50' : 'bg-blue-50 border-blue-200'
                          }`}
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-medium text-sm">{notification.title}</p>
                              <p className="text-xs text-gray-600 mt-1">{notification.message}</p>
                            </div>
                            {!notification.isRead && (
                              <div className="w-2 h-2 bg-blue-500 rounded-full mt-1" />
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-sm">אין התראות חדשות</p>
                  )}
                </div>
              </PopoverContent>
            </Popover>

            {/* User Profile */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center space-x-2 h-10">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-blue-600 text-white">
                      {getInitials(user.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="text-right">
                    <p className="text-sm font-medium">{user.name}</p>
                    <p className="text-xs text-gray-500">{user.title}</p>
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64">
                <div className="p-3 border-b">
                  <div className="flex items-center space-x-3">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback className="bg-blue-600 text-white">
                        {getInitials(user.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{user.name}</p>
                      <p className="text-sm text-gray-500">{user.email}</p>
                      <p className="text-xs text-gray-400">{user.roleDescription}</p>
                    </div>
                  </div>
                </div>
                
                <DropdownMenuItem onClick={() => setShowUserSwitcher(!showUserSwitcher)}>
                  <Users className="h-4 w-4 mr-2" />
                  החלף משתמש
                </DropdownMenuItem>
                
                <DropdownMenuItem>
                  <User className="h-4 w-4 mr-2" />
                  פרופיל משתמש
                </DropdownMenuItem>
                
                <DropdownMenuItem>
                  <Settings className="h-4 w-4 mr-2" />
                  הגדרות
                </DropdownMenuItem>
                
                <DropdownMenuSeparator />
                
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="h-4 w-4 mr-2" />
                  התנתק
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* User Switcher Dropdown */}
      {showUserSwitcher && (
        <div className="absolute top-16 left-0 right-0 bg-white border-b shadow-lg z-50">
          <div className="max-w-7xl mx-auto px-4 py-3">
            <h3 className="text-sm font-medium text-gray-700 mb-2">בחר משתמש:</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-2">
              {allUsers.map((switchUser) => (
                <Button
                  key={switchUser.id}
                  variant={user.id === switchUser.id ? "default" : "outline"}
                  onClick={() => handleSwitchUser(switchUser.id)}
                  className="justify-start text-right"
                >
                  <Avatar className="h-6 w-6 mr-2">
                    <AvatarFallback className="bg-blue-600 text-white text-xs">
                      {getInitials(switchUser.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm">{switchUser.name}</p>
                    <p className="text-xs text-gray-500">{switchUser.title}</p>
                  </div>
                </Button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default NavigationBar;
