"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import api from "@/services/api";
import { toast } from "react-toastify";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getPropertyById } from "@/services/propertyService/property";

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

  // Fetch property details
  const { data, isLoading } = useQuery({
    queryKey: ["property", id],
    queryFn: () => getPropertyById(id!),
    enabled: !!id,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 🧩 Image + File States
  const [newImages, setNewImages] = useState<File[]>([]);
  const [existingImages, setExistingImages] = useState<string[]>([]);
  const [previewNewImages, setPreviewNewImages] = useState<string[]>([]);
  const [utilityBill, setUtilityBill] = useState<File | null>(null);
  const [previewUtilityImage, setPreviewUtilityImage] = useState<string>("");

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
      setPreviewUtilityImage(p.utility_bill || "");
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
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setNewImages((prev) => [...prev, ...filesArray]);
      const previews = filesArray.map((file) => URL.createObjectURL(file));
      setPreviewNewImages((prev) => [...prev, ...previews]);
    }
  };

  // 🧾 Handle utility bill upload
  const handleUtilityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUtilityBill(file);
      setPreviewUtilityImage(URL.createObjectURL(file));
    }
  };

  // ❌ Remove existing image
  const removeExistingImage = (index: number) => {
    setExistingImages((prev) => prev.filter((_, i) => i !== index));
  };

  // ❌ Remove newly added image
  const removeNewImage = (index: number) => {
    setNewImages((prev) => prev.filter((_, i) => i !== index));
    setPreviewNewImages((prev) => prev.filter((_, i) => i !== index));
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
        reader.onerror = (error) => reject(error);
      });

    const newImagesBase64 = await Promise.all(newImages.map(convertToBase64));
    const utilityBillBase64 = utilityBill ? await convertToBase64(utilityBill) : null;

    const payload = {
      ...formData,
      existingImages,            // keep previous image URLs
      newImages: newImagesBase64, // Base64 strings for new images
      utility_bill: utilityBillBase64, // Base64 string if exists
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

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen text-gray-500">
        Loading property details...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-6 bg-white rounded-lg shadow-md p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Edit Property</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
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

          {/* New Images */}
          {/* 🖼️ New Images Upload */}
{/* <div>
  <label className="block text-sm font-medium text-gray-700 mb-2">
    Add New Images
  </label>
  <div
    onClick={() =>
      document.getElementById("newImageUpload")?.click()
    }
    className="border-2 border-dashed border-gray-300 rounded-xl p-6 flex flex-col items-center justify-center text-gray-500 cursor-pointer hover:border-indigo-500 hover:text-indigo-600 transition"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-10 w-10 mb-2 text-gray-400"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 4v16m8-8H4"
      />
    </svg>
    <span className="text-sm">Click or drag to upload property images</span>
    <input
      id="newImageUpload"
      type="file"
      multiple
      accept="image/*"
      onChange={handleImageChange}
      className="hidden"
    />
  </div>

  {previewNewImages.length > 0 && (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
      {previewNewImages.map((src, i) => (
        <div
          key={i}
          className="relative group rounded-lg overflow-hidden border shadow-sm hover:shadow-md transition"
        >
          <img
            src={src}
            alt={`Preview ${i}`}
            className="w-full h-32 object-cover rounded-md"
          />
          <button
            type="button"
            onClick={() => removeNewImage(i)}
            className="absolute top-1 right-1 bg-black bg-opacity-50 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  )}
</div>

{/* 🧾 Utility Bill Upload */}
{/* <div>
  <label className="block text-sm font-medium text-gray-700 mb-2">
    Upload Utility Bill
  </label>

  <div
    onClick={() =>
      document.getElementById("utilityBillUpload")?.click()
    }
    className="border-2 border-dashed border-gray-300 rounded-xl p-6 flex flex-col items-center justify-center text-gray-500 cursor-pointer hover:border-indigo-500 hover:text-indigo-600 transition"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-10 w-10 mb-2 text-gray-400"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 4v16m8-8H4"
      />
    </svg>
    <span className="text-sm">
      Click or drag to upload your utility bill
    </span>
    <input
      id="utilityBillUpload"
      type="file"
      accept="image/*"
      onChange={handleUtilityChange}
      className="hidden"
    />
  </div>

  {previewUtilityImage && (
    <div className="mt-4 relative group w-40">
      <img
        src={previewUtilityImage}
        alt="Utility Bill"
        className="w-40 h-40 object-cover rounded-lg border shadow-sm"
      />
      <button
        type="button"
        onClick={() => {
          setUtilityBill(null);
          setPreviewUtilityImage("");
        }}
        className="absolute top-1 right-1 bg-black bg-opacity-50 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
      >
        ✕
      </button>
    </div>
  )}
</div>  */}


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
