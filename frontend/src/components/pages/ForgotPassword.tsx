import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setLoading(true);
    // TODO: Implement the logic to send a reset email
    setLoading(false);
    // Simulate error for demonstration (remove or replace with real logic)
    // if (error) {
    //   setError('Failed to send reset email.');
    // } else {
      setMessage('Password reset email sent! Please check your inbox.');
    // }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md w-full max-w-sm">
        <h2 className="text-2xl font-bold mb-6 text-center">Forgot Password</h2>
        {message && <div className="mb-4 text-green-600">{message}</div>}
        {error && <div className="mb-4 text-red-500">{error}</div>}
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full mb-6 px-3 py-2 border rounded"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        <button
          type="submit"
          className="w-full bg-propitious-primary text-white py-2 rounded font-semibold"
          disabled={loading}
        >
          {loading ? 'Sending...' : 'Send Reset Email'}
        </button>
        <p className="mt-4 text-center text-sm">
          <Link to="/login" className="text-propitious-primary font-semibold hover:underline">Back to Sign In</Link>
        </p>
      </form>
    </div>
  );
};

export default ForgotPassword; 