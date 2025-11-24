import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface User {
  id: string;
  phone: string;
  name: string;
  email?: string;
  role: 'driver' | 'rider';
  photo?: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  signIn: (phone: string, otp: string) => Promise<void>;
  signUp: (data: { phone: string; name: string; email?: string; photo?: string }) => Promise<void>;
  signOut: () => Promise<void>;
  updateRole: (role: 'driver' | 'rider') => Promise<void>;
  updateUser: (data: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const userData = await AsyncStorage.getItem('user');
      if (userData) {
        setUser(JSON.parse(userData));
      }
    } catch (error) {
      console.error('Failed to load user:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const signIn = async (phone: string, otp: string) => {
    const mockUser: User = {
      id: Math.random().toString(36).substring(7),
      phone,
      name: 'User',
      role: 'rider',
    };
    await AsyncStorage.setItem('user', JSON.stringify(mockUser));
    setUser(mockUser);
  };

  const signUp = async (data: { phone: string; name: string; email?: string; photo?: string }) => {
    const newUser: User = {
      id: Math.random().toString(36).substring(7),
      phone: data.phone,
      name: data.name,
      email: data.email,
      photo: data.photo,
      role: 'rider',
    };
    await AsyncStorage.setItem('user', JSON.stringify(newUser));
    setUser(newUser);
  };

  const signOut = async () => {
    await AsyncStorage.removeItem('user');
    setUser(null);
  };

  const updateRole = async (role: 'driver' | 'rider') => {
    if (user) {
      const updatedUser = { ...user, role };
      await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
    }
  };

  const updateUser = async (data: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...data };
      await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, signIn, signUp, signOut, updateRole, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
