'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import {
  Home,
  Search,
  PlusSquare,
  MessageSquare,
  User,
  LogOut,
  LogIn,
  Building2,
  Menu,
  X,
  ChevronDown,
  Calendar
} from 'lucide-react';
import { api } from '@/services/api';

import Skeleton from 'react-loading-skeleton';

export const Navigation = () => {
  const { user, logout, isLoggedIn, loading } = useAuth() as any;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [picture, setPicture] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Only run on client
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleLogout = async () => {
    await logout();
  };

  const handleFetchProfileImage = async () => {
    if (!isMounted) return; // isMounted is defined, not isClient
    
    try {
      // Check localStorage first
      const cachedPicture = localStorage.getItem("profile-picture");
      
      if (cachedPicture) {
        setPicture(cachedPicture);
        return;
      }

      // If not in cache, fetch from API
      const res = await api.get(
        `${process.env.NEXT_PUBLIC_ENDPOINT}/profile/getProfilePic?user_id=${user.id}`
      );
      
      const image = res.data.image;
      const imageUrl = image?.replace(/"/g, '');
      
      if (imageUrl) {
        // Set state
        setPicture(imageUrl);
        
        // Save to localStorage
        localStorage.setItem("profile-picture", imageUrl);
      }
      
    } catch (error) {
      console.error("Failed to fetch profile picture:", error);
    }
  };

  useEffect(() => {
    if (user && isMounted) {
      handleFetchProfileImage();
    }
  }, [user, isMounted]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProfileDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const navItems = [
    { name: 'Home', path: '/', icon: <Home className="h-4 w-4" /> },
    { name: 'Properties', path: '/home/properties', icon: <Search className="h-4 w-4" /> },
  ];

  const userFeatures = isLoggedIn ? [
    { name: 'Add Property', path: '/home/host/properties/new', icon: <PlusSquare className="h-4 w-4" /> },
    { name: 'My Properties', path: '/home/host/properties', icon: <Building2 className="h-4 w-4" /> },
    { name: 'My Bookings', path: '/home/bookings', icon: <Calendar className="h-4 w-4" /> },
    { name: 'Messages', path: '/home/messages', icon: <MessageSquare className="h-4 w-4" /> },
  ] : [];

  if (loading) {
    return <nav className="shadow-sm flex items-center h-16 sticky z-[99999] w-full top-0 bg-white/40 backdrop-blur-xl">
      <div className='flex mx-auto max-w-[80%] w-full justify-between'>
        <Skeleton width={150} height={25} />
        <div className='flex gap-4'>
          <Skeleton width={100} height={25} />
          <Skeleton width={100} height={25} />
        </div>
        <div className='flex items-center gap-4'>
          <Skeleton width={50} height={25} />
          <Skeleton circle width={25} height={25} />
        </div>
      </div>
    </nav>;
  }

  return (
    <nav className="shadow-sm sticky z-[99999] w-full top-0 bg-white/40 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-bold text-indigo-600 mr-1">Propitious</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path} className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 hover:text-gray-900 transition-colors">
                {item.icon}
                <span className="ml-2">{item.name}</span>
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            {isLoggedIn ? (
              <>
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                    className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 focus:outline-none"
                  >
                    <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0 border border-gray-300">
                      <span className="text-indigo-600 font-medium text-sm">
                        {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                      </span>
                    </div>
                    <span className="hidden sm:block">{user?.name || 'User'}</span>
                    <ChevronDown className="h-4 w-4" />
                  </button>

                  {isProfileDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200">
                      <div className="px-4 py-2 border-b border-gray-100">
                        <p className="text-sm font-medium text-gray-900">{user?.name || 'User'}</p>
                        <p className="text-xs text-gray-500">{user?.email}</p>
                        <span className="inline-block mt-1 px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800">
                          {user?.role === 'ADMIN' ? 'Host' : 'User'}
                        </span>
                      </div>

                      {userFeatures.map((item) => (
                        <Link 
                          key={item.path} 
                          href={item.path} 
                          className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" 
                          onClick={() => setIsProfileDropdownOpen(false)}
                        >
                          {item.icon}
                          <span className="ml-3">{item.name}</span>
                        </Link>
                      ))}

                      <div className="border-t border-gray-100 pt-1">
                        <Link 
                          href="/dashboard" 
                          className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" 
                          onClick={() => setIsProfileDropdownOpen(false)}
                        >
                          <User className="h-4 w-4" />
                          <span className="ml-3">Dashboard</span>
                        </Link>
                        <Link 
                          href="/home/profile" 
                          className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" 
                          onClick={() => setIsProfileDropdownOpen(false)}
                        >
                          <User className="h-4 w-4" />
                          <span className="ml-3">Profile</span>
                        </Link>
                        <button 
                          onClick={() => {
                            handleLogout();
                            setIsProfileDropdownOpen(false);
                          }} 
                          className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          <LogOut className="h-4 w-4" />
                          <span className="ml-3">Logout</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <Link href="/login" className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">Sign In</Link>
                <Link href="/signup" className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700 transition-colors">Sign Up</Link>
              </>
            )}

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navItems.map((item) => (
                <Link 
                  key={item.path} 
                  href={item.path} 
                  className="flex items-center px-3 py-2 text-base font-medium text-gray-700 rounded-md hover:bg-gray-100 hover:text-gray-900" 
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.icon}
                  <span className="ml-3">{item.name}</span>
                </Link>
              ))}

              {userFeatures.map((item) => (
                <Link 
                  key={item.path} 
                  href={item.path} 
                  className="flex items-center px-3 py-2 text-base font-medium text-gray-700 rounded-md hover:bg-gray-100 hover:text-gray-900" 
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.icon}
                  <span className="ml-3">{item.name}</span>
                </Link>
              ))}

              {isLoggedIn && (
                <>
                  <Link 
                    href="/dashboard" 
                    className="flex items-center px-3 py-2 text-base font-medium text-gray-700 rounded-md hover:bg-gray-100 hover:text-gray-900" 
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <User className="h-4 w-4" />
                    <span className="ml-3">Dashboard</span>
                  </Link>
                  <Link 
                    href="/home/profile" 
                    className="flex items-center px-3 py-2 text-base font-medium text-gray-700 rounded-md hover:bg-gray-100 hover:text-gray-900" 
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <User className="h-4 w-4" />
                    <span className="ml-3">Profile</span>
                  </Link>
                  <button 
                    onClick={() => {
                      handleLogout();
                      setIsMobileMenuOpen(false);
                    }} 
                    className="flex items-center w-full px-3 py-2 text-base font-medium text-gray-700 rounded-md hover:bg-gray-100 hover:text-gray-900"
                  >
                    <LogOut className="h-4 w-4" />
                    <span className="ml-3">Logout</span>
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};