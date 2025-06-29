
import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const { signIn, isLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('Please enter both email and password');
      return;
    }

    try {
      const { error, data } = await signIn(email, password);
      console.log('Login result:', { error, data });
      console.log(error.message)
      
      if (error) {
        setError(error.message || 'Login failed');
      } else {
        // Navigate to dashboard on successful login

        navigate('/dashboard');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('An unexpected error occurred. Please try again.');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md w-full max-w-sm">
        <h2 className="text-2xl font-bold mb-6 text-center">Sign In</h2>
        
        {error && (
          <div className="mb-4 p-3 text-red-500 bg-red-50 border border-red-200 rounded">
            {error}
          </div>
        )}
        
        <input
          type="email"
          placeholder="Email"
          className="w-full mb-4 px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-propitious-primary"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          disabled={isLoading}
        />
        
        <input
          type="password"
          placeholder="Password"
          className="w-full mb-2 px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-propitious-primary"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          disabled={isLoading}
        />
        
        <div className="mb-6 text-right">
          <Link to="/forgot-password" className="text-sm text-propitious-primary hover:underline">
            Forgot password?
          </Link>
        </div>
        
        <button 
          type="submit" 
          className="w-full bg-propitious-primary text-white py-2 rounded font-semibold hover:bg-propitious-primary/90 disabled:opacity-50"
          disabled={isLoading}
        >
          {isLoading ? 'Signing In...' : 'Sign In'}
        </button>
        
        <p className="mt-4 text-center text-sm">
          Don't have an account?{' '}
          <Link to="/signup" className="text-propitious-primary font-semibold hover:underline">
            Sign Up
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
