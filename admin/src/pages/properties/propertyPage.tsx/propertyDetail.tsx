'use client';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';
import { useState,useEffect} from 'react';
import 'react-datepicker/dist/react-datepicker.css';

import { Card } from '@/components/ui/card';
import PropertyInfoCard from './propertyInfo';

import { useAuth } from '@/hooks/useAuth';
import  api  from '@/services/api';
import { ChevronLeft } from 'lucide-react';
import {useParams} from 'react-router-dom';
import useFetch from '@/hooks/useFetch';
import { useNavigate } from 'react-router-dom';
import { useSidebar } from '@/context/sideBarContext';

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



// Skeleton component
const Skeleton = ({ className = "" }) => (
  <div className={`bg-gray-200 animate-pulse rounded ${className}`} />
)

// Main image skeleton
const MainImageSkeleton = () => (
  <div className="relative aspect-video rounded-lg overflow-hidden bg-gray-200">
    <Skeleton className="w-full h-full" />
  </div>
)

// Thumbnail images skeleton
const ThumbnailSkeleton = () => (
  <div className="grid grid-cols-4 gap-4 mt-4">
    {[...Array(4)].map((_, i) => (
      <Skeleton key={i} className="relative aspect-video w-full" />
    ))}
  </div>
)

// Property owner skeleton
const PropertyOwnerSkeleton = () => (
  <div className="p-6 border-y">
    <Skeleton className="h-6 w-32 mb-4" />
    <div className="space-y-3">
      <Skeleton className="h-4 w-48" />
      <Skeleton className="h-4 w-40" />
    </div>
  </div>
)

// Booking card skeleton
const BookingCardSkeleton = () => (
  <Card className="p-6 !rounded-2xl sticky top-[80px] shadow border space-y-4">
    <Skeleton className="h-6 w-40" />
    <div className="space-y-3">
      <div className="flex gap-2">
        <Skeleton className="flex-1 h-10 rounded" />
        <Skeleton className="flex-1 h-10 rounded" />
      </div>
      <Skeleton className="h-10 w-full rounded-full" />
    </div>
  </Card>
)

// Property info skeleton
const PropertyInfoSkeleton = () => (
  <div className="space-y-4">
    <Skeleton className="h-6 w-32 mb-4" />
    <div className="space-y-3">
      {[...Array(4)].map((_, i) => (
        <Skeleton key={i} className="h-4 w-full" />
      ))}
    </div>
  </div>
)

const PropertyDetails = () => {
  const {isCollapsedDesktop} = useSidebar()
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
  

  const [selectedImage, setSelectedImage] = useState(0);


   useEffect(() => {
    if (errorProperty || (!property && !loadingProperty)) {
      const timeout = setTimeout(() => {
        window.location.href = `${import.meta.env.VITE_FRONTEND_URL}`;
      }, 10000);
  
      return () => clearTimeout(timeout);
    }
  }, [errorProperty || !property && !loadingProperty]);
  
  if (errorProperty || !property && !loadingProperty) {
    return (
      <div className = {`flex justify-center items-center ${
      isCollapsedDesktop
        ? 'w-[180vh] sm:w-[120vh] md:w-[140vh] lg:w-[190vh] xl:w-[190vh] 2xl:w-[190vh]'
        : 'w-[170vh] sm:w-[90vh] md:w-[120vh] lg:w-[150vh] xl:w-[165vh] 2xl:w-[165vh]'
    } min-h-screen p-4`}>
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
          <p className="text-red-900 font-semibold">
            Error loading Page Redirecting to login...
          </p>
        </div>
      </div>
    );
  }

  
 


 

 
    

  return (
    <div  className={`flex flex-col  min-h-screen p-4
    ${
      isCollapsedDesktop
        ? 'w-[180vh] sm:w-[120vh] md:w-[140vh] lg:w-[200vh] xl:w-[190vh] 2xl:w-[190vh]'
        : 'w-[170vh] sm:w-[90vh] md:w-[120vh] lg:w-[150vh] xl:w-[165vh] 2xl:w-[165vh]'
    }
  `}>
      <button onClick={()=>navigate(-1)}  className="w-fit hover:text-white transition-all mb-4 px-4 py-2 bg-gradient-to-r from-blue-700 to-blue-300 bg-via-blue  shadow:sm rounded hover:bg-gray-100 flex items-center">Back <ChevronLeft/></button>
      <div className=" w-full grid gap-4 ">
        {/* Left content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Images Section */}
          {loadingProperty ? (
            <>
              <MainImageSkeleton />
              <ThumbnailSkeleton />
            </>
          ) : (
            <>
              <div>
                <div className=" w-full relative aspect-video rounded-lg overflow-hidden">
                  <img
                    src={property?.images?.[selectedImage] || '/placeholder-property.jpg'}
                    alt={property?.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="grid grid-cols-4 gap-4 mt-4 shadow">
                  {property?.images.map((img, idx) => (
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
            </>
          )}

          {/* Property Owner Section */}
          {loadingProperty ? (
            <PropertyOwnerSkeleton />
          ) : (
            <div className="p-6 !flex-1 border rounded-lg">
              <h3 className="text-xl font-semibold mb-4">Property Owner</h3>
              {property?.host ? (
                <div className="space-y-2 text-bold">
                  <p>Name: {property?.host.full_name}</p>
                </div>
              ) : (
                <p>Owner info not available</p>
              )}
            </div>
          )}

          {/* Property Info Section */}
          {loadingProperty ? (
            <PropertyInfoSkeleton />
          ) : (
            <PropertyInfoCard property={property} />
          )}
        </div>

        {/* Sidebar */}
     
      </div>
    </div>
  );
};

export default PropertyDetails;