
export type UserRole = 'system-admin' | 'contractor' | 'private' | 'bank' | 'lawyer';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  title: string;
  roleDescription: string;
  avatar?: string;
  phone?: string;
  address?: string;
  isActive: boolean;
  lastLogin?: Date;
  createdAt: Date;
  notifications: Notification[];
  unreadNotifications: number;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  isRead: boolean;
  createdAt: Date;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
