
import { useState, useEffect } from 'react';
import { User, AuthState } from '@/types/user';
import { initialUsers, demoCredentials } from '@/data/usersData';

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
  });

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        setAuthState({
          user,
          isAuthenticated: true,
          isLoading: false,
        });
      } catch (error) {
        console.error('Error parsing stored user:', error);
        setAuthState(prev => ({ ...prev, isLoading: false }));
      }
    } else {
      setAuthState(prev => ({ ...prev, isLoading: false }));
    }
  }, []);

  const login = (email: string, password: string): { success: boolean; user?: User; error?: string } => {
    const credentials = demoCredentials[email as keyof typeof demoCredentials];
    
    if (!credentials || credentials.password !== password) {
      return { success: false, error: 'פרטי התחברות שגויים' };
    }

    const user = initialUsers.find(u => u.id === credentials.userId);
    if (!user) {
      return { success: false, error: 'משתמש לא נמצא' };
    }

    // Update last login
    const updatedUser = { ...user, lastLogin: new Date() };
    
    setAuthState({
      user: updatedUser,
      isAuthenticated: true,
      isLoading: false,
    });

    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    
    return { success: true, user: updatedUser };
  };

  const logout = () => {
    setAuthState({
      user: null,
      isAuthenticated: false,
      isLoading: false,
    });
    localStorage.removeItem('currentUser');
  };

  const switchUser = (userId: string) => {
    const user = initialUsers.find(u => u.id === userId);
    if (user) {
      const updatedUser = { ...user, lastLogin: new Date() };
      setAuthState({
        user: updatedUser,
        isAuthenticated: true,
        isLoading: false,
      });
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    }
  };

  const updateUserNotifications = (userId: string, notifications: any[]) => {
    if (authState.user && authState.user.id === userId) {
      const updatedUser = {
        ...authState.user,
        notifications,
        unreadNotifications: notifications.filter(n => !n.isRead).length,
      };
      setAuthState(prev => ({ ...prev, user: updatedUser }));
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    }
  };

  return {
    ...authState,
    login,
    logout,
    switchUser,
    updateUserNotifications,
    allUsers: initialUsers,
  };
};
