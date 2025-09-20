'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { api } from '@/services/api';
import { toast } from "react-toastify";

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
  host_id: string;

}

const AMENITIES = [
  'WiFi', 'Air Conditioning', 'Heating', 'Kitchen', 'Washing Machine',
  'Dryer', 'Parking', 'Gym', 'Pool', 'Garden', 'Balcony', 'Terrace',
  'Elevator', 'Security', 'Pet Friendly', 'Smoking Allowed'
];

export default function NewPropertyPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [utility_bill, setUtilityBill] = useState<File | null>(null);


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
    host_id: '',
  });

  const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  const [images, setImages] = useState<File[]>([]);
  const [previewImages, setPreviewImages] = useState<string[]>([]);
  const [previewUtilityImage, setPreviewUtilityImage] = useState<string>('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUtilityBill(file);
      // Create preview URL for utility bill
      const previewUrl = URL.createObjectURL(file);
      setPreviewUtilityImage(previewUrl);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    setError("");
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
    setError(null);
    // const handleUtilityUpload = async(e:React.FormEvent)
    toast.update('Creating property...');
    try {
      const imageData = new FormData();
      for (const image of images) {
        imageData.append("image", await convertToBase64(image));
      }
      const utilityBillData = new FormData()
      if(utility_bill){
        utilityBillData.append("utility_bill",await convertToBase64(utility_bill))
      }


      const handle = await fetch('/api/images/upload', {
        method: 'POST',
        body: imageData,
      }).then(res => res.json());
      const utilityBillRes = await fetch('/api/images/utility-upload',{
        method:"POST",
        body: utilityBillData
      })
      const utilityRes = await utilityBillRes.json()

      const response = await api.post(`${process.env.NEXT_PUBLIC_ENDPOINT}/properties/create`, { ...formData, images: handle,utility_bill:utilityRes });

      if (response.data.success) {
        toast.success('Property created successfully!');
        router.push('/home/host/properties');
      } else {
        setError(response.data.message || 'Property creation failed.');
      }
    } catch (err: any) {
      console.error('Property creation error:', err);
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
      const filesArray = Array.from(e.target.files);
      setImages(prev => [...prev, ...filesArray]);
      const previews = filesArray.map(file => URL.createObjectURL(file));
      setPreviewImages(prev => [...prev, ...previews]);
    }
  };  

  const handleRemoveImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
    setPreviewImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleAmenityChange = (amenity: string) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity],
    }));
  };

  // Cleanup function to revoke object URLs when component unmounts
  React.useEffect(() => {
    return () => {
      if (previewUtilityImage) {
        URL.revokeObjectURL(previewUtilityImage);
      }
      previewImages.forEach(url => URL.revokeObjectURL(url));
    };
  }, [previewUtilityImage, previewImages]);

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
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700">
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
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700">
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
                      <label htmlFor="price_per_night" className="block text-sm font-medium text-gray-700">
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
                      <label htmlFor="location" className="block text-sm font-medium text-gray-700">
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
                      <label htmlFor="bedrooms" className="block text-sm font-medium text-gray-700">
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
                      <label htmlFor="bathrooms" className="block text-sm font-medium text-gray-700">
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
                      <label htmlFor="max_guests" className="block text-sm font-medium text-gray-700">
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
                      <label htmlFor="area" className="block text-sm font-medium text-gray-700">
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
                    <label htmlFor="images" className="block text-sm font-medium text-gray-700">
                      Property Images
                    </label>
                    <input
                      type="file"
                      name="images"
                      id="images"
                      multiple
                      accept="image/*"
                      onChange={handleImageChange}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    />
                    <p className="mt-1 text-sm text-gray-500">
                      You can select multiple images. The first image will often be used as the primary display image.
                    </p>

                    {previewImages.length > 0 && (
                      <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                        {previewImages.map((src, index) => (
                          <div key={index} className="relative w-full h-32 border rounded overflow-hidden">
                            <img
                              src={src}
                              alt={`Preview ${index + 1}`}
                              className="object-cover w-full h-full"
                            />
                            <button
                              type="button"
                              onClick={() => handleRemoveImage(index)}
                              className="absolute top-1 right-1 bg-red-500 text-white text-xs px-2 py-1 rounded"
                            >
                              ✕
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div>
                    <label htmlFor="utility_bill" className="block text-sm font-medium text-gray-700">
                      Utility Bill
                    </label>
                    <input
                      type="file"
                      name="utility_bill"
                      id="utility_bill"
                      accept="image/*,.pdf"
                      onChange={handleFileChange}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    />
                    <p className="mt-1 text-sm text-gray-500">
                      Upload a utility bill to verify property ownership.
                    </p>
                    {previewUtilityImage && (
                      <div className="mt-4">
                        <div className="relative w-full h-32 border rounded overflow-hidden max-w-xs">
                          <img
                            src={previewUtilityImage}
                            alt="Utility Bill Preview"
                            className="object-cover w-full h-full"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              setUtilityBill(null);
                              setPreviewUtilityImage('');
                            }}
                            className="absolute top-1 right-1 bg-red-500 text-white text-xs px-2 py-1 rounded hover:bg-red-600"
                          >
                            ✕
                          </button>
                        </div>
                      </div>
                    )}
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
                disabled={loading}
                className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Creating Property...' : 'Create Property'}
              </button>
            </div>
          </form>
        </div><p className='text-orange-500 text-center text-sm my-5'>Note: <span className='text-orange-800'>2% </span>would be deducted from the proposed amount before settlment !!</p>
           
      </div>
      
    </div>
  );
}
