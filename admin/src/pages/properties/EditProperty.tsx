"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import api from "@/services/api";
import { toast } from "react-toastify";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getPropertyById } from "@/services/propertyService/property";
import { useSidebar } from "@/context/sideBarContext";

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
  "WiFi",
  "Air Conditioning",
  "Heating",
  "Kitchen",
  "Washing Machine",
  "Dryer",
  "Parking",
  "Gym",
  "Pool",
  "Garden",
  "Balcony",
  "Terrace",
  "Elevator",
  "Security",
  "Pet Friendly",
  "Smoking Allowed",
];

export default function EditPropertyPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
const {isCollapsedDesktop} = useSidebar()
  // Fetch property details
  const { data, isLoading,error } = useQuery({
    queryKey: ["property", id],
    queryFn: () => getPropertyById(id!),
    enabled: !!id,
  });

  const [loading, setLoading] = useState(false);
  const [errorMessage, setError] = useState<string | null>(null);

  // 🧩 Image + File States
  const [newImages, setNewImages] = useState<File[]>([]);
  const [existingImages, setExistingImages] = useState<string[]>([]);

  // 🧾 Form State
  const [formData, setFormData] = useState<FormState>({
    title: "",
    description: "",
    price_per_night: "",
    location: "",
    max_guests: "",
    bedrooms: "",
    bathrooms: "",
    area: "",
    amenities: [],
    host_id: "",
  });

  // Prefill data
  useEffect(() => {
    if (data?.data) {
      const p = data.data;
      setFormData({
        title: p.title || "",
        description: p.description || "",
        price_per_night: p.price_per_night?.toString() || "",
        location: p.location || "",
        max_guests: p.max_guests?.toString() || "",
        bedrooms: p.bedrooms?.toString() || "",
        bathrooms: p.bathrooms?.toString() || "",
        area: p.area?.toString() || "",
        amenities: p.amenities || [],
        host_id: p.host_id || "",
      });
      setExistingImages(p.images || []);
    }
  }, [data]);

  // Handle input changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAmenityChange = (amenity: string) => {
    setFormData((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter((a) => a !== amenity)
        : [...prev.amenities, amenity],
    }));
  };

  // 🖼️ Handle image uploads


  // 🧾 Handle utility bill upload


  // ❌ Remove existing image
  const removeExistingImage = (index: number) => {
    setExistingImages((prev) => prev.filter((_, i) => i !== index));
  };

  // ❌ Remove newly added image
  const removeNewImage = (index: number) => {
    setNewImages((prev) => prev.filter((_, i) => i !== index));
   
  };

  // 🧠 Handle submit
 // 🧠 Handle submit as JSON
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);
  setError(null);

  try {
    // Convert new images to Base64
    const convertToBase64 = (file: File): Promise<string> =>
      new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = (error) => reject(errorMessage);
      });

    const newImagesBase64 = await Promise.all(newImages.map(convertToBase64));
   

    const payload = {
      ...formData,
      existingImages,            // keep previous image URLs
      newImages: newImagesBase64, // Base64 strings for new images
         };

    const res = await api.patch(`/admin/properties/${id}`, payload, {
      headers: { "Content-Type": "application/json" },
    });

    if (res.data.success) {
      toast.success("Property updated successfully!");
      navigate("/properties");
    } else {
      setError(res.data.message || "Property update failed.");
    }
  } catch (err: any) {
    setError(err.response?.data?.message || "Failed to update property.");
  } finally {
    setLoading(false);
  }
};
 useEffect(() => {
  if (error) {
    const timeout = setTimeout(() => {
      window.location.href = `${import.meta.env.VITE_FRONTEND_URL}`;
    }, 10000);

    return () => clearTimeout(timeout);
  }
}, [error]);

if (error) {
  return (
    <div className={`flex flex-col justify-center items-center min-h-screen p-4
    ${
      isCollapsedDesktop
        ? 'w-[180vh] sm:w-[120vh] md:w-[140vh] lg:w-[200vh] xl:w-[190vh] 2xl:w-[210vh]'
        : 'w-[170vh] sm:w-[90vh] md:w-[120vh] lg:w-[150vh] xl:w-[165vh] 2xl:w-[165vh]'
    }
  `}>
      <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
        <p className="text-red-900 font-semibold">
          Error loading Page Redirecting to login...
        </p>
      </div>
    </div>
  );
}
  if (isLoading) {
    return (
      <div className={`flex flex-col justify-center items-center min-h-screen p-4
    ${
      isCollapsedDesktop
        ? 'w-[180vh] sm:w-[120vh] md:w-[140vh] lg:w-[200vh] xl:w-[190vh] 2xl:w-[210vh]'
        : 'w-[170vh] sm:w-[90vh] md:w-[120vh] lg:w-[150vh] xl:w-[165vh] 2xl:w-[165vh]'
    }
  `}>
        Loading property details...
      </div>
    );
  }

  return (
    <div className={`flex flex-col justify-center items-center min-h-screen p-4
    ${
      isCollapsedDesktop
        ? 'w-[180vh] sm:w-[120vh] md:w-[140vh] lg:w-[200vh] xl:w-[190vh] 2xl:w-[210vh]'
        : 'w-[170vh] sm:w-[90vh] md:w-[120vh] lg:w-[150vh] xl:w-[165vh] 2xl:w-[165vh]'
    }
  `}>
      <div className="w-full mx-auto px-6 bg-white rounded-lg shadow-md p-8">
        <h1 className="w-full font-bold text-gray-900 mb-6">Edit Property</h1>

        <form onSubmit={handleSubmit} className=" w-full space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Title</label>
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full mt-1 border border-gray-300 rounded-md p-2"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full mt-1 border border-gray-300 rounded-md p-2"
            />
          </div>

          {/* Amenities */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Amenities
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {AMENITIES.map((a) => (
                <label key={a} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.amenities.includes(a)}
                    onChange={() => handleAmenityChange(a)}
                    className="h-4 w-4 text-indigo-600"
                  />
                  <span className="ml-2 text-gray-700 text-sm">{a}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Existing Images */}
          {existingImages.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Existing Images
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-2">
                {existingImages.map((src, i) => (
                  <div key={i} className="relative group">
                    <img
                      src={src}
                      alt={`Existing ${i}`}
                      className="rounded-md border w-full h-32 object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removeExistingImage(i)}
                      className="absolute top-1 right-1 bg-black bg-opacity-50 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

 


          {/* Buttons */}
                <div className="flex justify-end space-x-3 mt-6">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
            >
              {loading ? "Updating..." : "Update Property"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
