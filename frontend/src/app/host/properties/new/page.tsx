'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../../../hooks/useAuth';
import { api } from '@/services/api'; // Ensure this 'api' instance is configured correctly for your backend base URL
import axios from 'axios';

interface FormState {
  title: string;
  description: string;
  price_per_night: string;
  location: string;
  max_guests: string;
  bedrooms: string;
  bathrooms: string;
  area: string;
  amenities: string[];
  host_id:string;
}

const AMENITIES = [
  'WiFi', 'Air Conditioning', 'Heating', 'Kitchen', 'Washing Machine',
  'Dryer', 'Parking', 'Gym', 'Pool', 'Garden', 'Balcony', 'Terrace',
  'Elevator', 'Security', 'Pet Friendly', 'Smoking Allowed'
];

export default function NewPropertyPage() {
  const router = useRouter();
  const { user } = useAuth(); // Assumes useAuth provides a 'user' object with an 'id'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState<FormState>({
    title: '',
    description: '',
    price_per_night: '',
    location: '',
    max_guests: '',
    bedrooms: '',
    bathrooms: '',
    area: '',
    amenities: [],
    host_id:''
  });
  const [images, setImages] = useState<File[]>([]); // State to hold File objects

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      setError('Only authenticated users can create properties.');
      return;
    }

    if (images.length === 0) {
      setError('Please select at least one image for your property.');
      return;
    }

    setLoading(true);
    setError(null); // Clear previous errors

    try {
      const formDataToSend = new FormData();

      // Append all text fields
      formDataToSend.append("title", formData.title.toString());
      formDataToSend.append("description", formData.description.toString());
      formDataToSend.append("price_per_night", formData.price_per_night)
      formDataToSend.append("location", formData.location);
      formDataToSend.append("max_guests",formData.max_guests.toString());
      formDataToSend.append("bedrooms", formData.bedrooms.toString());
      formDataToSend.append("bathrooms", formData.bathrooms.toString());
      formDataToSend.append("area", formData.area.toString());
      formDataToSend.append('host_id', user.id) 
      

      // Amenities as a comma-separated string
      formDataToSend.append('amenities', formData.amenities.join(','));

      // Append all images. The key 'images' must match the field name in your Multer middleware (e.g., upload.array('images')).
      images.forEach((image) => {
        formDataToSend.append('images', image);
      });

      // --- Important Debugging Step ---
      // This will show you exactly what's inside your FormData object before sending.
      // You should see 'images' with 'File { ... }' entries here.
      console.log('FormData Contents before sending:');
      for (const pair of formDataToSend.entries()) {
        console.log(`${pair[0]}:`, pair[1]);
      }
      // --- End Debugging Step ---

      // Send the request. For file uploads, we need to use axios directly without the Content-Type header
      // The browser will automatically set the correct multipart/form-data Content-Type with boundary
      const response = await axios.post(`${process.env.NEXT_PUBLIC_ENDPOINT }/properties/images`, formDataToSend, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          // Don't set Content-Type - let the browser set it automatically for FormData
        }
      });

      if (response.data.success) {
        alert('Property created successfully!'); // User feedback
        router.push('/host/properties'); // Redirect on success
      } else {
        // Handle cases where backend sends success: false but with a message
        setError(response.data.message || 'Property creation failed.');
      }
    } catch (err: any) {
      console.error('Property creation error:', err);
      // More specific error messages from backend
      setError(err.response?.data?.message || 'Failed to create property. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setImages(Array.from(e.target.files)); // Convert FileList to an array of File objects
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

  // Pre-rendering check for user (typical for protected routes)
  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900">
            Access denied. User account required.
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

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="price_per_night"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Price per Night (₦)
                      </label>
                      <input
                        type="number"
                        name="price_per_night"
                        id="price_per_night"
                        required
                        min="0"
                        value={formData.price_per_night}
                        onChange={handleChange}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="location"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Location
                      </label>
                      <input
                        type="text"
                        name="location"
                        id="location"
                        required
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="e.g., Lagos, Nigeria"
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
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
                        min="0"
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
                        min="0"
                        value={formData.bathrooms}
                        onChange={handleChange}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="max_guests"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Max Guests
                      </label>
                      <input
                        type="number"
                        name="max_guests"
                        id="max_guests"
                        required
                        min="1"
                        value={formData.max_guests}
                        onChange={handleChange}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="area"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Area (sq ft)
                      </label>
                      <input
                        type="number"
                        name="area"
                        id="area"
                        required
                        min="0"
                        value={formData.area}
                        onChange={handleChange}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Amenities
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {AMENITIES.map((amenity) => (
                        <label key={amenity} className="flex items-center">
                          <input
                            type="checkbox"
                            checked={formData.amenities.includes(amenity)}
                            onChange={() => handleAmenityChange(amenity)}
                            className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                          />
                          <span className="ml-2 text-sm text-gray-700">{amenity}</span>
                        </label>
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
                      multiple // Allows selection of multiple files
                      accept="image/*" // Restricts file selection to image types
                      onChange={handleImageChange}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    />
                    <p className="mt-1 text-sm text-gray-500">
                      You can select multiple images. The first image will often be used as the primary display image.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-4">
              <button
                type="button"
                onClick={() => router.back()}
                className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading} // Disable button during submission
                className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Creating Property...' : 'Create Property'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}