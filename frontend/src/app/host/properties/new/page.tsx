'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../../../hooks/useAuth';
import { propertyService } from '@/services/propertyService';
import { Property } from '@/types/property';

type PropertyFormData = Omit<Property, 'id' | 'host' | 'reviews' | 'rating' | 'createdAt' | 'updatedAt'>;

interface FormState {
  title: string;
  description: string;
  type: Property['type'];
  price: string;
  location: {
    address: string;
    city: string;
    state: string;
    country: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  amenities: string[];
  bedrooms: string;
  bathrooms: string;
  maxGuests: string;
}

export default function NewPropertyPlaceholder() {
  return <div>New Property page under construction.</div>;
}

export function NewPropertyPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const token = localStorage.getItem("token")
  const [formData, setFormData] = useState<FormState>({
    title: '',
    description: '',
    type: 'apartment',
    price: '',
    location: {
      address: '',
      city: '',
      state: '',
      country: '',
      coordinates: {
        lat: 0,
        lng: 0,
      },
    },
    amenities: [],
    bedrooms: '',
    bathrooms: '',
    maxGuests: '',
  });
  const [images, setImages] = useState<File[]>([]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || user.role !== 'host') {
      setError('Only hosts can create properties');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // Create property
      const property = await propertyService.createProperty({
        title: formData.title,
        description: formData.description,
        type: formData.type,
        price: Number(formData.price),
        location: formData.location,
        amenities: formData.amenities,
        bedrooms: Number(formData.bedrooms),
        bathrooms: Number(formData.bathrooms),
        maxGuests: Number(formData.maxGuests),
        hostId: user.id,
        images: [],
        availability: [],
      });

      // Upload images if any
      if (images.length > 0) {
        const uploadedImages = await propertyService.uploadPropertyImages(property.id, images);
        // Update property with image URLs
        await propertyService.updateProperty(property.id, {
          images: uploadedImages,
        });
      }

      router.push('/host/dashboard');
    } catch (err) {
      setError('Failed to create property');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => {
        const newState = { ...prev };
        if (parent === 'location') {
          newState.location = {
            ...prev.location,
            [child]: value,
          };
        }
        return newState;
      });
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setImages(Array.from(e.target.files));
    }
  };

  const handleAmenityChange = (amenity: string) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity],
    }));
  };

  if (!user || user.role !== 'host') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900">
            Access denied. Host account required.
          </h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">
            Add New Property
          </h1>

          <form onSubmit={handleSubmit} className="space-y-8">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md">
                {error}
              </div>
            )}

            <div className="bg-white shadow sm:rounded-lg">
              <div className="px-4 py-5 sm:p-6">
                <div className="space-y-6">
                  <div>
                    <label
                      htmlFor="title"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Property Title
                    </label>
                    <input
                      type="text"
                      name="title"
                      id="title"
                      required
                      value={formData.title}
                      onChange={handleChange}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="description"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Description
                    </label>
                    <textarea
                      name="description"
                      id="description"
                      rows={4}
                      required
                      value={formData.description}
                      onChange={handleChange}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="type"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Property Type
                    </label>
                    <select
                      name="type"
                      id="type"
                      required
                      value={formData.type}
                      onChange={handleChange}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    >
                      <option value="apartment">Apartment</option>
                      <option value="house">House</option>
                      <option value="villa">Villa</option>
                      <option value="condo">Condo</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="price"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Price per Night
                    </label>
                    <input
                      type="number"
                      name="price"
                      id="price"
                      required
                      min="0"
                      value={formData.price}
                      onChange={handleChange}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="bedrooms"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Bedrooms
                      </label>
                      <input
                        type="number"
                        name="bedrooms"
                        id="bedrooms"
                        required
                        min="1"
                        value={formData.bedrooms}
                        onChange={handleChange}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="bathrooms"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Bathrooms
                      </label>
                      <input
                        type="number"
                        name="bathrooms"
                        id="bathrooms"
                        required
                        min="1"
                        value={formData.bathrooms}
                        onChange={handleChange}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="maxGuests"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Maximum Guests
                    </label>
                    <input
                      type="number"
                      name="maxGuests"
                      id="maxGuests"
                      required
                      min="1"
                      value={formData.maxGuests}
                      onChange={handleChange}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Location
                    </label>
                    <div className="mt-1 grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <input
                        type="text"
                        name="location.address"
                        placeholder="Street Address"
                        required
                        value={formData.location.address}
                        onChange={handleChange}
                        className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                      />
                      <input
                        type="text"
                        name="location.city"
                        placeholder="City"
                        required
                        value={formData.location.city}
                        onChange={handleChange}
                        className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                      />
                      <input
                        type="text"
                        name="location.state"
                        placeholder="State/Province"
                        required
                        value={formData.location.state}
                        onChange={handleChange}
                        className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                      />
                      <input
                        type="text"
                        name="location.country"
                        placeholder="Country"
                        required
                        value={formData.location.country}
                        onChange={handleChange}
                        className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Amenities
                    </label>
                    <div className="mt-2 grid grid-cols-2 gap-4 sm:grid-cols-3">
                      {[
                        'WiFi',
                        'Kitchen',
                        'Washer',
                        'Dryer',
                        'Air Conditioning',
                        'Heating',
                        'TV',
                        'Pool',
                        'Gym',
                        'Parking',
                        'Elevator',
                        'Wheelchair Accessible',
                      ].map(amenity => (
                        <div key={amenity} className="flex items-center">
                          <input
                            type="checkbox"
                            id={amenity}
                            checked={formData.amenities.includes(amenity)}
                            onChange={() => handleAmenityChange(amenity)}
                            className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                          />
                          <label
                            htmlFor={amenity}
                            className="ml-2 block text-sm text-gray-900"
                          >
                            {amenity}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="images"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Property Images
                    </label>
                    <input
                      type="file"
                      name="images"
                      id="images"
                      multiple
                      accept="image/*"
                      onChange={handleImageChange}
                      className="mt-1 block w-full"
                    />
                    <p className="mt-1 text-sm text-gray-500">
                      Upload up to 10 images of your property
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
              >
                {loading ? 'Creating...' : 'Create Property'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
} 