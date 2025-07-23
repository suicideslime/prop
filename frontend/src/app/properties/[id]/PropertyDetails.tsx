"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Icons } from '@/components/ui/icons';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/hooks/useAuth';
import { api } from '@/services/api';
import { useRouter } from 'next/navigation';
import ReactDatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

import React from 'react';
import axios from 'axios';
import { isNull } from 'util';

interface Property {
  id: string;
  title: string;
  description: string;
  price_per_night: number;
  location: string;
  property_type: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  images: string[];
  amenities: string[];
  created_at: string;
  host?: {
    id: string;
    full_name: string;
    email: string;
    phone_number: string;
  };
}

interface PropertyDetailsProps {
  propertyId: string;
}

const PropertyDetails = ({ propertyId }: PropertyDetailsProps) => {
  const router = useRouter();
  const { user } = useAuth();

  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedImage, setSelectedImage] = useState(0);
  const [isPropertyOwner, setIsPropertyOwner] = useState(false);
  const [checkIn, setCheckIn] = useState<Date | null>(null);
  const [checkOut, setCheckOut] = useState<Date | null>(null);
  const [bookings,setBookings] = useState<string [] | null>(null)
  console.log(user)

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const response = await api.get(`/properties/${propertyId}`);
        setProperty(response.data?.data || null);
        console.log(property)
      } catch (err) {
        setError('Failed to load property details. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchProperty();
  }, [propertyId]);

  useEffect(() => {
    if (user && property?.host?.full_name) {
      setIsPropertyOwner(user.name === property.host.full_name);
    }
  }, [user, property]);
 
  const formatPrice = (price?: number) => {
    if (typeof price !== 'number') return 'N/A';
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0,
    }).format(price);
  };

  if (loading) {
    return (
      <div className="container py-8">
        <div className="flex items-center justify-center py-12">
          <Icons.spinner className="h-8 w-8 animate-spin" />
        </div>
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="container py-8">
        <div className="text-center py-12">
          <p className="text-red-500">{error || 'Property not found'}</p>
        </div>
      </div>
    );
    
  }
  const handleSubmit = async function(){
      
      if (!property || !property.id || !user?.id || !property.host?.id) {
            console.error("Missing required IDs");
            return;
          }
      const data = {
            // property_id: z.string().uuid(),
            // user_id: z.string().uuid(),
            // check_in: z.string().datetime(),
            // check_out: z.string().datetime(),
            // total_price: z.number().positive(),    
            // location:z.string().optional(),
            // image:z.string().optional()
          title:property.title,  
          amenities:property.amenities,
          property_id: property.id,
          user_id:user.id,
          host_id:property.host.id, 
          check_in:checkIn,   
          check_out:checkOut,
          total_price:property.price_per_night,
          location:property.location , 
          image:property.images[0]  
          
      }
      console.log(data)
      const token = localStorage.getItem("token")
      const response = await axios.post(
            `${process.env.NEXT_PUBLIC_ENDPOINT}/bookings/${property.id}`,
            data,
            {
              headers: {
                Authorization: `Bearer ${token}`
              }
            }
          );
       if (response){
            alert("bookings created successfully")
            router.push("/bookings")
       }else{
            alert("Bookings creation failed")
       }   

  }

console.log(property)
  return (
    <div className="container py-8">
      <div className="grid gap-8 lg:grid-cols-3 items-stretch min-h-[600px]">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8 flex flex-col h-full">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-video rounded-lg overflow-hidden">
              <img
                src={
                  property.images && property.images[selectedImage]
                    ? `http://localhost:3002/${property.images[selectedImage]}`
                    : '/placeholder-property.jpg'
                }
                alt={property.title || 'Property image'}
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="grid grid-cols-4 gap-4">
              {property.images?.length ? property.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative aspect-video overflow-hidden rounded ${
                    selectedImage === index ? 'ring-2 ring-primary' : ''
                  }`}
                >
                  <img
                    src={
                      image && image.length > 0
                        ? `http://localhost:3002/${image}`
                        : '/placeholder-property.jpg'
                    }
                    alt={property.title || 'Property thumbnail'}
                    className="absolute inset-0 h-full w-full object-cover object-center"
                  />
                </button>
              )) : (
                <p className="text-sm text-muted-foreground">No images available</p>
              )}
            </div>
          </div>

          {/* Property Details */}
          <Card className="p-6 flex-1 flex flex-col justify-between h-full">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-3xl font-bold">{property.title || 'Untitled Property'}</h1>
                <p className="text-muted-foreground mt-2">{property.location || 'Location unavailable'}</p>
              </div>
              <Badge variant="secondary">{property.property_type || 'Type unknown'}</Badge>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="flex items-center gap-2">
                <Icons.bed className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Bedrooms</p>
                  <p className="font-semibold">{property.bedrooms ?? 'N/A'}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Icons.bath className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Bathrooms</p>
                  <p className="font-semibold">{property.bathrooms ?? 'N/A'}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Icons.ruler className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Area</p>
                  <p className="font-semibold">{property.area ?? 'N/A'} sq ft</p>
                </div>
              </div>
            </div>

            <Tabs defaultValue="description" className="mt-8">
              <TabsList>
                <TabsTrigger value="description">Description</TabsTrigger>
                <TabsTrigger value="amenities">Amenities</TabsTrigger>
              </TabsList>
              <TabsContent value="description" className="mt-4">
                <p className="text-muted-foreground whitespace-pre-line">
                  {property.description || 'No description available.'}
                </p>
              </TabsContent>
              <TabsContent value="amenities" className="mt-4">
                {property.amenities?.length ? (
                  <div className="grid grid-cols-2 gap-4">
                    {property.amenities.map((amenity) => (
                      <div key={amenity} className="flex items-center gap-2">
                        <Icons.check className="h-4 w-4 text-primary" />
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">No amenities listed.</p>
                )}
              </TabsContent>
            </Tabs>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6 lg:space-y-8 bg-gray-50 rounded-xl p-4 lg:sticky lg:top-8 flex flex-col h-full">
          <div className="flex-1 flex flex-col space-y-5 lg:space-y-8">
            {/* Price Card */}
            <Card className="p-6 shadow border h-36">
              <p className="text-3xl font-bold">{formatPrice(property.price_per_night)}</p>
              <Button className="w-full mt-4" onClick={() => router.push("/messages")}>
                {!isPropertyOwner ? 'Contact Owner' : "Check Bookings"}
              </Button>
            </Card>

            {/* Booking Form */}
            {!isPropertyOwner && (
              <Card className="p-6 shadow border mt-8">
                <h3 className="text-xl font-semibold mb-4 text-gray-800">Book this property</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Check-in</label>
                    <ReactDatePicker
                      selected={checkIn}
                      onChange={(date) => setCheckIn(date)}
                      selectsStart
                      startDate={checkIn}
                      endDate={checkOut}
                      minDate={new Date()}
                      placeholderText="Select check-in date"
                      className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Check-out</label>
                    <ReactDatePicker
                      selected={checkOut}
                      onChange={(date) => setCheckOut(date)}
                      selectsEnd
                      startDate={checkIn}
                      endDate={checkOut}
                      minDate={checkIn || new Date()}
                      placeholderText="Select check-out date"
                      className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <Button
                    className="w-full mt-2"
                    onClick={() => {
                      if (!checkIn || !checkOut) {
                        alert("Please select both check-in and check-out dates.");
                        return;
                      }
                      // TODO: Connect to booking API
                      alert(`Booking from ${checkIn.toLocaleDateString()} to ${checkOut.toLocaleDateString()}`);
                      handleSubmit()
                    }}
                  >
                    Book Now
                  </Button>
                </div>
              </Card>
            )}
          </div>

          {/* Owner Info */}
          <Card className="p-6 shadow border mt-6 h-[17.5rem]">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">Property Owner</h3>
            {property.host ? (
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Name</p>
                  <p className="font-medium text-gray-900">{property.host.full_name}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium text-gray-900">{property.host.email}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p className="font-medium text-gray-900">{property.host.phone_number}</p>
                </div>
              </div>
            ) : (
              <p className="text-muted-foreground">Owner information unavailable.</p>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
