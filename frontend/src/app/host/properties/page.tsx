'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useAuth } from '@/hooks/useAuth';
import { api } from '@/services/api';

interface Property {
  id: string;
  title: string;
  description: string;
  price_per_night: number;
  location: string;
  host_id: string;
  max_guests: number;
  bedrooms: number;
  bathrooms: number;
  area: number;
  amenities: string[];
  images: string[];
  created_at: string;
  updated_at: string;
}

export default function HostPropertiesPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) {
      router.push('/');
      return;
    }

    const fetchProperties = async () => {
      try {
        setLoading(true);
        const response = await api.get('/properties');
        console.log(response)
        
        if (response.data.success) {
          // Filter properties by current user's host_id
          const userProperties = response.data.data.filter(
            (property: Property) => property.host_id === user.id
          
          );
          console.log('Frontend - Property object received:', userProperties);
          console.log('Frontend - Image URL received for next/image src:', userProperties.images && userProperties.images.length > 0 ? userProperties.images[0] : 'No image');
          setProperties(userProperties);
        } else {
          setError('Failed to load properties');
        }
      } catch (err: any) {
        console.error('Error fetching properties:', err);
        setError(err.response?.data?.message || 'Failed to load properties');
      } finally {
        setLoading(false);
      }
    };

    console.log('Current user:', user);
    fetchProperties();
  }, [user, router]);

  const handleDeleteProperty = async (propertyId: string) => {
    if (!confirm('Are you sure you want to delete this property?')) return;

    try {
      const response = await api.delete(`/properties/${propertyId}`);
      
      if (response.data.success) {
        setProperties(properties.filter(property => property.id !== propertyId));
      } else {
        setError('Failed to delete property');
      }
    } catch (err: any) {
      console.error('Error deleting property:', err);
      setError(err.response?.data?.message || 'Failed to delete property');
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Properties</h1>
            <p className="mt-2 text-gray-600">
              Manage your properties and view their performance
            </p>
          </div>
          <button
            onClick={() => router.push('/host/properties/new')}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Add New Property
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md mb-6">
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          </div>
        ) : properties.length === 0 ? (
          <div className="text-center py-12">
            <h3 className="text-lg font-medium text-gray-900">
              No properties found
            </h3>
            <p className="mt-2 text-gray-600">
              Start by adding your first property
            </p>
            <button
              onClick={() => router.push('/host/properties/new')}
              className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Add Property
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {properties.map(property => (
              <div
                key={property.id}
                className="bg-white shadow rounded-lg overflow-hidden"
              >
                <div className=" relative w-full h-48 overflow-hidden">
                  <img
                    src={property.images && property.images.length > 0 ?`http://localhost:3002/${property.images[0]}`  : '/placeholder-property.jpg'}
                    alt={property.title}
                    // fill
                    className=" absolute object-cover object-center"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium text-gray-900">
                      {property.title}
                    </h3>
                    <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                      Active
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-gray-500">
                    {property.location}
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Price per night</p>
                      <p className="mt-1 text-sm font-medium text-gray-900">
                        ₦{property.price_per_night?.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Guests</p>
                      <p className="mt-1 text-sm font-medium text-gray-900">
                        {property.max_guests} max
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-4 text-sm text-gray-500">
                    <div>
                      <span className="font-medium">{property.bedrooms}</span> beds
                    </div>
                    <div>
                      <span className="font-medium">{property.bathrooms}</span> baths
                    </div>
                    <div>
                      <span className="font-medium">{property.area}</span> sq ft
                    </div>
                  </div>
                  <div className="mt-6 flex justify-end space-x-4">
                    <button
                      onClick={() => handleDeleteProperty(property.id)}
                      className="inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                      Delete
                    </button>
                    <button
                      onClick={() =>
                        router.push(`/host/properties/${property.id}/edit`)
                      }
                      className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() =>
                        router.push(`/properties/${property.id}`)
                      }
                      className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                      View
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
} 