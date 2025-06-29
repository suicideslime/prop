'use client'
import React, { createContext, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AuthState, User, LoginCredentials, SignupCredentials } from '../types/auth';
import { authService } from '../services/authService';

interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>;
  signup: (credentials: SignupCredentials) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: { name?: string; avatar?: string }) => Promise<void>;
  changePassword: (currentPassword: string, newPassword: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [state, setState] = useState<AuthState>({
    user: null,
    token: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    // Check for stored token on mount
    const token = localStorage.getItem('token');
    if (token) {
      authService.setAuthToken(token);
      loadUser();
    } else {
      setState(prev => ({ ...prev, loading: false }));
    }
  }, []);

  const loadUser = async () => {
    try {
      const user = await authService.getCurrentUser();
      const token = localStorage.getItem('token');
      setState({ user, token, loading: false, error: null });
    } catch (err) {
      localStorage.removeItem('token');
      authService.setAuthToken(null);
      setState({ user: null, token: null, loading: false, error: null });
    }
  };

  const login = async (credentials: LoginCredentials) => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      const { user, token } = await authService.login(credentials.email, credentials.password);
      localStorage.setItem('token', token);
      authService.setAuthToken(token);
      setState({ user, token, loading: false, error: null });
    
    } catch (err: any) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: err.response?.data?.message || 'Failed to login',
      }));
      throw err;
    }
  };

  const signup = async (credentials: SignupCredentials) => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      const { user, token } = await authService.signup(credentials);
      localStorage.setItem('token', token);
      authService.setAuthToken(token);
      setState({ user, token, loading: false, error: null });
      // router.push('/');
    } catch (err: any) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: err.response?.data?.message || 'Failed to sign up',
      }));
      throw err;
    }
  };

  const logout = async () => {
    try {
      await authService.logout();
    } finally {
      localStorage.removeItem('token');
      authService.setAuthToken(null);
      setState({ user: null, token: null, loading: false, error: null });
      router.push('/login');
    }
  };

  const updateProfile = async (data: { name?: string; avatar?: string }) => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      const user = await authService.updateProfile(data);
      setState(prev => ({ ...prev, user, loading: false, error: null }));
    } catch (err: any) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: err.response?.data?.message || 'Failed to update profile',
      }));
      throw err;
    }
  };

  const changePassword = async (currentPassword: string, newPassword: string) => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      await authService.changePassword(currentPassword, newPassword);
      setState(prev => ({ ...prev, loading: false, error: null }));
    } catch (err: any) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: err.response?.data?.message || 'Failed to change password',
      }));
      throw err;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        ...state,
        login,
        signup,
        logout,
        updateProfile,
        changePassword,
      }}
    >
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