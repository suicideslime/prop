'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { api } from '@/services/api';

const Page = () => {
  const { user } = useAuth();
  const router = useRouter();

  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
  });

  const [bankForm, setBankForm] = useState({
    account_name: '',
    account_number: '',
    bank_name: '',
  });

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!user) return;

    const fetchProfile = async () => {
      try {
        const res = await api.get(`${process.env.NEXT_PUBLIC_ENDPOINT}/profile/getProfile`, {
          params: {
            user_id: user.id,
            email: user.email,
          },
        });

        const profile = res.data;
        setFormData({
          full_name: profile.full_name || '',
          email: profile.email || '',
        });

        setBankForm({
          account_name: profile.bank?.account_name || '',
          account_number: profile.bank?.account_number || '',
          bank_name: profile.bank?.bank_name || '',
        });

      } catch (err) {
        console.error('Error fetching profile:', err);
      }
    };

    fetchProfile();
  }, [user]);

  const handleBankFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setBankForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    try {
      setIsLoading(true);

      const response = await api.post(`${process.env.NEXT_PUBLIC_ENDPOINT}/bank/create`, {
        user_id: user.id,
        ...bankForm,
      });

      console.log('Bank info saved:', response.data);
      alert('Bank info saved successfully');

    } catch (err) {
      console.error('Error saving bank info:', err);
      alert('Error saving bank info');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6 text-white">User Profile</h1>

      <div className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">Full Name</label>
          <div className="mt-1 text-sm text-gray-900">{formData.full_name || 'Not provided'}</div>
        </div>

        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700">Email Address</label>
          <div className="mt-1 text-sm text-gray-900">{formData.email || 'Not provided'}</div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white shadow-md rounded px-8 pt-6 pb-8">
        <h2 className="text-xl font-semibold mb-4">Bank Information</h2>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">Account Name</label>
          <input
            type="text"
            name="account_name"
            value={bankForm.account_name}
            onChange={handleBankFormChange}
            placeholder="John Doe"
            className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">Account Number</label>
          <input
            type="text"
            name="account_number"
            value={bankForm.account_number}
            onChange={handleBankFormChange}
            placeholder="0123456789"
            className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700">Bank Name</label>
          <input
            type="text"
            name="bank_name"
            value={bankForm.bank_name}
            onChange={handleBankFormChange}
            placeholder="e.g., GTBank (058)"
            className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded"
        >
          {isLoading ? 'Saving...' : 'Save Bank Info'}
        </button>
      </form>
    </div>
  );
};

export default Page;
