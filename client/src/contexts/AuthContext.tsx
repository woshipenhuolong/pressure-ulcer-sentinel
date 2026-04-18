import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, UserRole, mockUsers } from '@/lib/mockData';

interface AuthContextType {
  currentUser: User | null;
  login: (userId: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const login = (userId: string) => {
    const user = mockUsers.find(u => u.id === userId);
    if (user) setCurrentUser(user);
  };

  const logout = () => setCurrentUser(null);

  return (
    <AuthContext.Provider value={{
      currentUser,
      login,
      logout,
      isAuthenticated: !!currentUser,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

export const roleLabels: Record<UserRole, string> = {
  nurse: '护理员',
  supervisor: '班组长',
  manager: '机构管理者',
  family: '家属',
};

export const roleColors: Record<UserRole, string> = {
  nurse: 'bg-blue-100 text-blue-700',
  supervisor: 'bg-purple-100 text-purple-700',
  manager: 'bg-amber-100 text-amber-700',
  family: 'bg-green-100 text-green-700',
};
