'use client'
import { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { authService } from '@/services/authService';
import { User } from '@/types/auth';

interface AuthContextType {
  isLoggedIn: boolean
  user: User | null;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<User>;
  signup: (name: string, email: string, password: string, role: string) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: { name?: string; avatar?: string }) => Promise<void>;
  changePassword: (currentPassword: string, newPassword: string) => Promise<void>;
  googleSignIn: ({ email, name, picture, uid }) => Promise<void>;
  token:string |null
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [token,setToken]= useState<string|null>(null)
  const router = useRouter();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        return;
      }
      authService.setAuthToken(token);
      const user = await authService.getCurrentUser();
      if (user) {
        setUser(user);
        setIsLoggedIn(true);
      } else {
        authService.setAuthToken(null);
        setIsLoggedIn(false);
      }

    } catch (error) {
      console.error('Auth check error:', error);
      localStorage.removeItem('token');
      authService.setAuthToken(null);
      setIsLoggedIn(false);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    try {
      const response = await authService.login(email, password);
      setUser(response.user);
      setToken(response.token)
      setIsLoggedIn(true);
      return response.user
    
    } catch (error: any) {
      console.error('Login error:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Login failed. Please try again.';
      throw new Error(errorMessage);
    }
  };

  const signup = async (name: string, email: string, password: string, role: string) => {
    try {
      const response = await authService.signup({ name, email, password, role });
      setUser(response.user);
      setIsLoggedIn(true);
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || 'Registration failed. Please try again.';
      throw new Error(errorMessage);
    }
  };
  const googleSignIn = async ({ email, name, picture, uid }) => {
    try {
      const User = await authService.signInWithGoogle({ email, name, picture, uid })
      console.log(user)
      setUser(User.user)
      setIsLoggedIn(true)
    } catch (error) {
      const errorMesssage = error.response?.data?.message || error.message || "Registration failed,please try again"
      console.log(error)
    }
  }

  const logout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setUser(null);
      setIsLoggedIn(false);
      router.replace('/login');
    }
  };

  const updateProfile = async (data: { name?: string; avatar?: string }) => {
    try {
      setError(null);
      const updatedUser = await authService.updateProfile(data);
      setUser(updatedUser);
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || 'Failed to update profile.';
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  };


  const changePassword = async (currentPassword: string, newPassword: string) => {
    try {
      setError(null);
      await authService.changePassword(currentPassword, newPassword);
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || 'Failed to change password.';
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        error,
        login,
        signup,
        logout,
        updateProfile,
        changePassword,
        isLoggedIn,
        googleSignIn,
        token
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