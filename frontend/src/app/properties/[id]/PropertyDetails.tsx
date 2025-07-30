'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import axios from 'axios';
import ReactDatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Loading from '@/components/loading/loading';
import PropertyInfoCard from './propertyInfo';

import { useAuth } from '@/hooks/useAuth';
import { api } from '@/services/api';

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

const ESCROW_API_BASE = 'http://localhost:3002/api/escrow'; // proxy to backend if set up

const PropertyDetails = ({ propertyId }: PropertyDetailsProps) => {
  const router = useRouter();
  const { user } = useAuth();

  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedImage, setSelectedImage] = useState(0);
  const [isOwner, setIsOwner] = useState(false);
  const [checkIn, setCheckIn] = useState<Date | null>(null);
  const [checkOut, setCheckOut] = useState<Date | null>(null);
  const [loadingBooking, setLoadingBooking] = useState(false);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const res = await api.get(`/properties/${propertyId}`);
        setProperty(res.data?.data || null);
      } catch {
        setError('Failed to load property.');
      } finally {
        setLoading(false);
      }
    };
    fetchProperty();
  }, [propertyId]);

  useEffect(() => {
    if (user && property?.host?.full_name) {
      setIsOwner(user.name === property.host.full_name);
    }
  }, [user, property]);

  const formatPrice = (price?: number) => {
    return typeof price === 'number'
      ? new Intl.NumberFormat('en-NG', {
          style: 'currency',
          currency: 'NGN',
          maximumFractionDigits: 0,
        }).format(price)
      : 'N/A';
  };
  const calculateTotalPrice = (start: Date | null, end: Date | null, nightlyRate: number) => {
    if (!start || !end) return 0;
    const nights = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return nights * nightlyRate;
  };
  
  const handleBooking = async () => {
    const token = localStorage.getItem('token')
    if (!checkIn || !checkOut || !user || !property || !token) {
      return alert('Missing booking info or user not authenticated');
    }

    setLoadingBooking(true);

    try {
      const bookingRes = await api.post(
        `/bookings/${property.id}`,
        {
          title: property.title,
          property_id: property.id,
          user_id: user?.id,
          host_id: property.host.id,
          check_in: checkIn,
          check_out: checkOut,
          total_price: calculateTotalPrice(checkIn, checkOut, property.price_per_night),
          image:property.images[0]
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // if (bookingRes.status === 201) {
      //   const escrowPayload = {
      //     parties: [
      //       {
      //         role: 'buyer',
      //         customer: user.email,
              
      //       },
      //       {
      //         role: 'seller',
      //         customer: 
      //     process.env.ESCROW_ADMIN
      //         },
      //       ,
      //     ],
      //     currency: 'usd',
      //     description: `Booking for ${property.title}`,
      //     items: [
      //       {
      //         title:property.title,
      //         description: `Rental of ${property.description}`,
      //         type: 'general_merchandise',
      //         quantity: 1,
      //         schedule: [
      //           {
      //             amount: property.price_per_night,
      //             payer_customer: user.email,
      //             beneficiary_customer:process.env.ESCROW_ADMIN,
      //           },
      //         ],
      //       },
      //     ],
      //   };
      //   console.log(escrowPayload)

      //   const escrowRes = await axios.post(`${ESCROW_API_BASE}/transaction`, escrowPayload, {
      //     headers: { Authorization: `Bearer ${process.env.ESCROW_API_KEY}` },
      //   });
      //   console.log('✅ Full Escrow Response:', escrowRes);
      //   const txId =escrowRes.data?.id || escrowRes.data?.transaction?.id || escrowRes.data?.data?.id;

      //   const linkRes = await axios.get(`${ESCROW_API_BASE}/transaction/${txId}/web-link/pay`, {
      //     headers: { Authorization: `Bearer ${token}` },
      //   });

      //   if (linkRes.data?.web_link) {
      //     window.open(linkRes.data.web_link, '_blank');
      //   }

        router.push('/bookings');
      }
     catch (err) {
      console.error('Booking error:', err);
      alert('An error occurred while booking.');
    } finally {
      setLoadingBooking(false);
    }
  };

  if (loading) return <Loading />;

  if (error || !property)
    return (
      <div className="container py-8 text-center text-red-500">
        {error || 'Property not found'}
      </div>
    );

  return (
    <div className="container py-8">
      <div className="grid gap-8 lg:grid-cols-3">
        {/* Left content */}
        <div className="lg:col-span-2 space-y-8">
          <div>
            <div className="relative aspect-video rounded-lg overflow-hidden">
              <img
                src={property.images?.[selectedImage] || '/placeholder-property.jpg'}
                alt={property.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-4 mt-4">
              {property.images?.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`relative aspect-video overflow-hidden rounded ${
                    selectedImage === idx ? 'ring-2 ring-primary' : ''
                  }`}
                >
                  <img
                    src={img}
                    alt="Property thumbnail"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          <PropertyInfoCard property={property} />
        </div>

        {/* Sidebar */}
        <div className="space-y-6 bg-gray-50 rounded-xl p-4 lg:sticky lg:top-8">
          <Card className="p-6 shadow border">
            <p className="text-3xl font-bold">{formatPrice(property.price_per_night)}</p>
            <Button className="w-full mt-4" onClick={() => router.push('/messages')}>
              {!isOwner ? 'Contact Owner' : 'Check Bookings'}
            </Button>
          </Card>

          {!isOwner && (
            <Card className="p-6 shadow border">
              <h3 className="text-xl font-semibold mb-4">Book this property</h3>
              <div className="space-y-4">
                <div>
                  <label>Check-in</label>
                  <ReactDatePicker
                    selected={checkIn}
                    onChange={setCheckIn}
                    selectsStart
                    startDate={checkIn}
                    endDate={checkOut}
                    minDate={new Date()}
                    placeholderText="Select check-in"
                    className="w-full border px-3 py-2 rounded"
                  />
                </div>
                <div>
                  <label>Check-out</label>
                  <ReactDatePicker
                    selected={checkOut}
                    onChange={setCheckOut}
                    selectsEnd
                    startDate={checkIn}
                    endDate={checkOut}
                    minDate={checkIn || new Date()}
                    placeholderText="Select check-out"
                    className="w-full border px-3 py-2 rounded"
                  />
                </div>
                <Button className="w-full mt-2" onClick={handleBooking} disabled={loadingBooking}>
                  {loadingBooking ? <Loading /> : 'Book Now'}
                </Button>
              </div>
            </Card>
          )}

          <Card className="p-6 shadow border">
            <h3 className="text-xl font-semibold mb-4">Property Owner</h3>
            {property.host ? (
              <div className="space-y-2">
                <p>Name: {property.host.full_name}</p>
                <p>Email: {property.host.email}</p>
                <p>Phone: {property.host.phone_number}</p>
              </div>
            ) : (
              <p>Owner info not available</p>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
