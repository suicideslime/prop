'use client'
import React, { createContext, useContext, useState, useEffect } from 'react';

import { User, Session } from '@supabase/supabase-js';
import { fetchUserProfile, UserProfile, getVerificationStatus } from '@/utils/userUtils';
import { api } from '@/services/api';

// Define AuthTokens type
interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

interface AuthContextProps {
  user: User | null;
  session: Session | null;
  userProfile: UserProfile | null;
  isVerified: boolean;
  verificationStatus: string | null;
  userRoles: string[];
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<{
    error: Error | null;
    data: any | null;
  }>;
  signUp: (
    email: string,
    password: string,
    firstName: string,
    lastName: string,
    phoneNumber: string
  ) => Promise<{
    error: Error | null;
    data: any | null;
  }>;
  signOut: () => Promise<void>;
  logout: () => Promise<void>;
  refreshUserProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextProps>({
  user: null,
  session: null,
  userProfile: null,
  isVerified: false,
  verificationStatus: null,
  userRoles: [],
  isLoading: true,
  signIn: async () => ({ error: null, data: null }),
  signUp: async () => ({ error: null, data: null }),
  signOut: async () => {},
  logout: async () => {},
  refreshUserProfile: async () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isVerified, setIsVerified] = useState(false);
  const [verificationStatus, setVerificationStatus] = useState<string | null>(null);
  const [userRoles, setUserRoles] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [tokens, setTokens] = useState<AuthTokens | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const storedToken = localStorage.getItem('token');
        if (storedToken) {
          await fetchUser(storedToken);
        }
      } catch (err) {
        console.error('Error loading user:', err);
        localStorage.removeItem('token');
      } finally {
        setLoading(false);
      }
    };
    loadUser();
  }, []);

  const fetchUser = async (token: string) => {
    try {
      const response = await api.get('/auth/me');
      setUser(response.data);
    } catch (err) {
      console.error('Error fetching user:', err);
      throw err;
    }
  };

  const refreshUserProfile = async () => {
    const token = localStorage.getItem('token');
    if (token) {
      await fetchUser(token);
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      setError(null);
      setLoading(true);
      
      const response = await api.post('/login', { email, password });
      const { user, token,status,message } = response.data || response;
        console.log
      
      console.log('Login response:', response);
      
      if (status!== 'success') {
        throw new Error(message || 'Login failed');
      }
      
    
      if (!token || !user) {
        throw new Error('Invalid login response - missing token or user data');
      }
      
      localStorage.setItem('token', token);
      setUser(user);
      
      return { data: response, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred during login';
      setError(errorMessage);
      console.error('Login error:', err);
      return { 
        data: null, 
        error: new Error(errorMessage)
      };
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (
    email: string,
    password: string,
    firstName: string,
    lastName: string,
    phoneNumber: string
  ) => {
    try {
      setError(null);
      setLoading(true);
      
      const response = await api.post('/auth/register', {
        email,
        password,
        firstName,
        lastName,
        phoneNumber,
      });
      console.log('Register response:', response);
      const { status,user,token,message} = response.data
      
      if (status !== 'success') {
        throw new Error(message || 'Registration failed');
      }
      
      // const { user, token } = response.data || response;
      
      if (!token || !user) {
        throw new Error('Invalid registration response - missing token or user data');
      }
      
      localStorage.setItem('token', token);
      setUser(user);
      
      return { data: response, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred during registration';
      setError(errorMessage);
      console.error('Registration error:', err);
      return { 
        data: null, 
        error: new Error(errorMessage)
      };
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    localStorage.removeItem('token');
    setUser(null);
    setSession(null);
    setUserProfile(null);
    setIsVerified(false);
    setVerificationStatus(null);
    setUserRoles([]);
    setTokens(null);
  };

  const logout = signOut;

  const value = {
    user,
    session,
    userProfile,
    isVerified,
    verificationStatus,
    userRoles,
    signIn,
    signUp,
    signOut,
    logout,
    loading,
    isLoading: loading,
    refreshUserProfile,
    tokens,
    error,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
