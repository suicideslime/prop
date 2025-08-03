'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import ChangePasswordForm from '@/components/ui/ChangePasswordForm';
import { useRouter } from 'next/navigation';
import { useProfileImageUpload } from '@/hooks/useProfileImageUpload';
import { api } from '@/services/api';
import { convertToBase64 } from '@/utils/convertToBase64';
export default function ProfilePage() {
  const { user, updateProfile, loading, error } = useAuth();
  const router = useRouter();
  const [formError, setFormError] = useState('');
  const [picture, setPicture] = useState<File | null>(null);
  const [loadingSubmit, setLoadingSubmit] = useState(false);

  const {
    imageUrl: profilePicture,
    uploading,
    uploadError,
    handleImageUpload,
    resetImage,
  } = useProfileImageUpload();

  const [formData, setFormData] = useState({
    name: user?.full_name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    bio: user?.bio || '',
  });
     
  const handleLogin = () => {
    router.push('/login');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPicture(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!picture) return;

    setFormError('');
    setLoadingSubmit(true);

    try {
      const imageData = new FormData();
      imageData.append("image",  await convertToBase64(picture as any));

      const res = await fetch('/api/images/single-upload', {
        method: 'POST',
        body: imageData,
      });

      const result = await res.json();
      console.log(result)
      const response = await api.post(`${process.env.NEXT_PUBLIC_ENDPOINT}/profile/create`,{
        full_name:user.name,
        email:user.email,
        image:result,
        user_id:user.id
      })
      if (response.data.success){
        alert('profile picture updated successfully')
        router.push("/")
      }

      

      if (!res.ok) {
        throw new Error(result.message || 'Upload failed');
      }

      console.log('Upload success:', result);
    } catch (e: any) {
      setFormError(e.message || 'Something went wrong');
    } finally {
      setLoadingSubmit(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
        <div className="bg-white p-6 rounded-xl shadow-md text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Please log in to view your profile
          </h2>
          <button
            className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition"
            onClick={handleLogin}
          >
            Log In
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-4xl mx-auto space-y-10">
        {/* Profile Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Your Profile</h1>
          <p className="text-sm text-gray-500">View and manage your account details</p>
        </div>

        {/* Profile Info */}
        <div className="bg-white shadow rounded-lg p-6 space-y-6">
          {formError && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md">
              {formError}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700">Full Name</label>
            <div className="mt-1 text-sm text-gray-900">{formData.name || 'Not provided'}</div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Email Address</label>
            <div className="mt-1 text-sm text-gray-900">{formData.email || 'Not provided'}</div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Phone Number</label>
            <div className="mt-1 text-sm text-gray-900">{formData.phone || 'Not provided'}</div>
          </div>
        </div>

        {/* Profile Picture Upload */}
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Update Profile Picture</h3>

          {profilePicture && (
            <img
              src={profilePicture}
              alt="Profile"
              className="h-32 w-32 object-cover rounded-full mb-4 border"
            />
          )}

          <div className="flex justify-start gap-[400px] items-center">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="mb-2"
            />
            <button
              type="button"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
              onClick={handleSubmit}
              disabled={loadingSubmit}
            >
              {loadingSubmit ? 'Uploading...' : 'Upload'}
            </button>
          </div>

          {uploading && <p className="text-sm text-gray-500">Uploading...</p>}
          {uploadError && <p className="text-sm text-red-500">Error: {uploadError}</p>}
        </div>

        {/* Host Dashboard */}
        {user?.role === 'host' && (
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Host Dashboard</h3>
            <p className="text-sm text-gray-600 mb-4">Manage your listings and bookings.</p>
            <a
              href="/host/dashboard"
              className="inline-block bg-indigo-100 text-indigo-700 px-4 py-2 rounded-md hover:bg-indigo-200 transition"
            >
              Go to Host Dashboard
            </a>
          </div>
        )}

        {/* Change Password */}
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Change Password</h3>
          <ChangePasswordForm />
        </div>
      </div>
    </div>
  );
}
