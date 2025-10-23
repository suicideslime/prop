'use client';
import { toast } from "react-toastify";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { Home, Building2, Search } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { signInWithGooglePopup } from '@/firebase';

export default function LoginPage() {
  const { login, loading, error, user, googleSignIn } = useAuth();
  const [isPending, setIsPending] = useState(false);
  const [googlePending, setGooglePending] = useState(false);
  const router = useRouter();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  useEffect(() => {
    if (user) router.push("/home");
  }, [user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsPending(true);
    try {
      const user = await login(formData.email, formData.password);
      console.log(user)
      if(user?.role === "ADMIN"){
       const token =localStorage.getItem("token")
        // console.log(token)
        window.location.href=`${process.env.NEXT_PUBLIC_ADMIN_URL_LINK}?token=${token}`
      }else{
        router.push("/home")
      }
      toast.success("User verified");

   
    } catch (err: any) {
      // console.log(err, "rr");
      toast.error(err?.message);
    } finally {
      setIsPending(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleGoogleSignIn = async () => {
    try {
      setGooglePending(true);
      const firebaseUser = await signInWithGooglePopup();
      console.log(firebaseUser)
      const { email, displayName: name, photoURL: picture, uid } = firebaseUser
      await googleSignIn({ email, name, picture, uid })

    } catch (err: any) {
      console.error(err);
      toast.error(err.message || 'Google sign-in failed');
    } finally {
      setGooglePending(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-2">
            Welcome Back
          </h2>
          <p className="text-sm text-gray-600">
            Sign in to your Propitious Home Finder account
          </p>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-xl rounded-lg sm:px-10">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email address
              </label>
              <div className="mt-1">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Enter your email address"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <div className="mt-1">
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Enter your password"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="text-sm">
                <Link href="/forgot-password" className="text-xs text-indigo-600 hover:text-indigo-500">
                  Forgot password?
                </Link>
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={isPending}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
              >
                {isPending ? 'Signing in...' : 'Sign in'}
              </button>
            </div>
          </form>

          {/* Google Button */}
          <div className="mt-6">
            <button
              onClick={handleGoogleSignIn}
              disabled={googlePending}
              className="w-full flex items-center justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
            >
              <img
                src="https://developers.google.com/identity/images/g-logo.png"
                alt="Google logo"
                className="w-5 h-5 mr-2"
              />
              {googlePending ? 'Signing in...' : 'Sign in with Google'}
            </button>
          </div>

          <div className="text-center mt-4">
            <p className="text-sm text-gray-600">
              Don't have an account?{' '}
              <Link href="/signup" className="font-medium text-indigo-600 hover:text-indigo-500">
                Create one here
              </Link>
            </p>
          </div>

          {/* Info section */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center mb-3">
              Whether you're looking for a home or listing your property
            </p>
            <div className="flex justify-center space-x-4">
              <div className="flex items-center text-xs text-gray-600">
                <Search className="w-3 h-3 mr-1" />
                <span>Tenants</span>
              </div>
              <div className="flex items-center text-xs text-gray-600">
                <Building2 className="w-3 h-3 mr-1" />
                <span>Hosts</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}