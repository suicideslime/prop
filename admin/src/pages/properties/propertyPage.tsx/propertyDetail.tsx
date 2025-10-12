'use client';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';
import { useState, useEffect } from 'react';
import ReactDatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Loading from '@/components/loading/loading';
import PropertyInfoCard from './propertyInfo';

import { useAuth } from '@/hooks/useAuth';
import  api  from '@/services/api';
import { toast } from 'react-toastify';
import { eachDayOfInterval } from 'date-fns';
import { toLocalDate } from '@/lib/utils';
import {useParams} from 'react-router-dom';
// Update the import path to the correct relative location of useFetch
import useFetch from '@/hooks/useFetch';
import { useNavigate } from 'react-router-dom';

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

interface BookingDate {
  check_in: string;
  check_out: string;
}



const PropertyDetails = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
   const { id } = useParams<{ id: string }>();

  // Use useFetch for property details
  const {
    data: property,
    loading: loadingProperty,
    error: errorProperty,
  } = useFetch<Property>(() => api.get(`/properties/${id}`).then(res => res.data?.data), [id]);

  // Use useFetch for booked dates
  const {
    data: bookedDates = [],
    loading: loadingDates,
    error: errorDates,
  } = useFetch<BookingDate[]>(() => api.get(`/bookings/dates/${id}`).then(res => res.data?.data || []), [id]);

  const [selectedImage, setSelectedImage] = useState(0);
  const [isOwner, setIsOwner] = useState(false);
  const [checkIn, setCheckIn] = useState<Date | null>(null);
  const [checkOut, setCheckOut] = useState<Date | null>(null);
  const [loadingBooking, setLoadingBooking] = useState(false);

  useEffect(() => {
    if (user && property?.host?.full_name) {
      setIsOwner(user.name === property.host.full_name);
    }
  }, [user, property]);

  const disabledDates = (bookedDates || []).flatMap(booking =>
    eachDayOfInterval({
      start: toLocalDate(booking.check_in),
      end: toLocalDate(booking.check_out)
    })
  );

  const calculateTotalPrice = (start: Date | null, end: Date | null, nightlyRate: number) => {
    if (!start || !end) return 0;
    const nights = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return nights * nightlyRate;
  };

  const handlePayment = async (payload) => {
    const token = localStorage.getItem('token');
    try {
      const paymentRes = await api.post(
        `/payment/initializeTransaction`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const paymentLink = paymentRes.data.data.authorization_url;
      console.log(paymentLink)

      // Redirect user to Paystack payment page
      window.location.assign(paymentLink)
    } catch (err) {
      toast.error('Failed to initiate payment. Please try again.');
    }
  };

  const handleBooking = async () => {
    const token = localStorage.getItem('token');
    if (!checkIn || !checkOut || !user || !property || !token) {
      toast.error('Missing booking info or user not authenticated')
      return;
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
          image: property.images[0],
          location: property.location,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (bookingRes?.data?.data?.id) {
        const payload = {
          email: user.email,
          booking_id: bookingRes.data.data.id,
          amount: bookingRes.data.data.total_price,
          status: 'pending',
          payment_method: 'paystack',
        };
        await handlePayment(payload);
      }
      toast.success("Booking created successfully")
      router.push('/home/bookings');
    }
    catch (err) {
      toast.error(err?.response?.data?.message);
    } finally {
      setLoadingBooking(false);
    }
  };

  if (loadingProperty || loadingDates) return <Loading />;

  if (errorProperty || !property)
    return (
      <div className="container py-8 text-center text-red-500">
        {errorProperty ? String(errorProperty) : 'Property not found'}
      </div>
    );
  return (
    <div className="container relative py-8">
      <button onClick={()=>navigate(-1)}>back</button>
      <div className="grid gap-4 lg:grid-cols-3">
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
              {property.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`relative aspect-video overflow-hidden rounded ${selectedImage === idx ? 'ring-2 ring-primary' : ''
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
          <div className="p-6 !flex-1 border-y">
            <h3 className="text-xl font-semibold mb-4">Property Owner</h3>
            {property.host ? (
              <div className="space-y-2">
                <p>Name: {property.host.full_name}</p>
                {/* <p>Email: {property.host.email}</p> */}
              </div>
            ) : (
              <p>Owner info not available</p>
            )}
          </div>
          <PropertyInfoCard property={property} />
        </div>

        {/* Sidebar */}
        <div className="space-y-6 rounded-2xl p-4 lg:sticky lg:top-8">
          {!isOwner && (
            <Card className="p-6 !rounded-2xl sticky top-[80px] shadow border">
              <h3 className="text-xl font-semibold">Book this property</h3>
              <div className="space-y-2">
                {
                  loadingDates ?
                    <Loading /> :
                    <div className='flex gap-2 my-5'>
                      <ReactDatePicker
                        selected={checkIn}
                        excludeDates={disabledDates}
                        onChange={setCheckIn}
                        selectsStart
                        startDate={checkIn}
                        endDate={checkOut}
                        minDate={new Date()}
                        placeholderText="Select check-in"
                        className="w-full border px-3 py-2 rounded"
                      />
                      <ReactDatePicker
                        selected={checkOut}
                        onChange={setCheckOut}
                        selectsEnd
                        startDate={checkIn}
                        endDate={checkOut}
                        minDate={new Date()}
                        excludeDates={disabledDates}
                        placeholderText="Select check-out"
                        className="w-full border px-3 py-2 rounded"
                      />
                    </div>
                }

                <Button className="w-full rounded-full mt-2" onClick={handleBooking} disabled={loadingBooking}>
                  {loadingBooking ? <Loading /> : 'Book Now'}
                </Button>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;