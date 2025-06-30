// 'use client';

// import { useState, useEffect } from 'react';
// import { useParams } from 'next/navigation';
// import Image from 'next/image';
// import { Button } from '@/components/ui/button';
// import { Card } from '@/components/ui/card';
// import { Badge } from '@/components/ui/badge';
// import { Icons } from '@/components/ui/icons';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import { useAuth } from '@/hooks/useAuth';
// import { Property } from '@/types/property';
// import { api } from '@/services/api';

// export default function PropertyPage() {
//   const params = useParams();
//   const { user } = useAuth();
//   const [property, setProperty] = useState<Property | []>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [selectedImage, setSelectedImage] = useState(0);
//   // useEffect(() => {
//   //   const fetchProperty = async () => {
//   //     try {
//   //       const response = await api.get(`/properties/${params.id}`);
//   //       setProperty(response.data);
//   //     } catch (err) {
  
//   // useEffect(() => {
//   //   const fetchProperty = async () => {
//   //     try {
//   //       const response = await api.get(`/properties/${params.id}`);
//   //       setProperty(response.data);
//   //     } catch (err) {
//   //       console.error('Error fetching property:', err);
//   //       setError('Failed to load property details. Please try again.');
//   //     } finally {
//   //       setLoading(false);
//   //     }
//   //   };

//   //       setError('Failed to load property details. Please try again.');
//   //     } finally {
//   //       setLoading(false);
//   //     }
//   //   };

//   //   fetchProperty();
//   // }, [params.id]);

//   const formatPrice = (price: number) => {
//     return new Intl.NumberFormat('en-NG', {
//       style: 'currency',
//       currency: 'NGN',
//       maximumFractionDigits: 0,
//     }).format(price);
//   };

//   if (loading) {
//     return (
//       <div className="container py-8">
//         <div className="flex items-center justify-center py-12">
//           <Icons.spinner className="h-8 w-8 animate-spin" />
//         </div>
//       </div>
//     );
//   }

//   if (error || !property) {
//     return (
//       <div className="container py-8">
//         <div className="text-center py-12">
//           <p className="text-red-500">{error || 'Property not found'}</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="container py-8">
//       <div className="grid gap-8 lg:grid-cols-3">
//         {/* Main Content */}
//         <div className="lg:col-span-2 space-y-8">
//           {/* Image Gallery */}
//           <div className="space-y-4">
//             <div className="relative aspect-video">
//               <Image
//                 src={(property.images || [])[selectedImage] || '/placeholder-property.jpg'}
//                 alt={property.title}
//                 fill
//                 className="object-cover rounded-lg"
//               />
//             </div>
//             {property.images && property.images.length > 1 && (
//               <div className="grid grid-cols-4 gap-4">
//                 {property.images.map((image, index) => (
//                   <button
//                     key={index}
//                     onClick={() => setSelectedImage(index)}
//                     className={`relative aspect-video ${
//                       selectedImage === index ? 'ring-2 ring-primary' : ''
//                     }`}
//                   >
//                     <Image
//                       src={image}
//                       alt={`${property.title} - Image ${index + 1}`}
//                       fill
//                       className="object-cover rounded-lg"
//                     />
//                   </button>
//                 ))}
//               </div>
//             )}
//           </div>

//           {/* Property Details */}
//           <Card className="p-6">
//             <div className="flex items-start justify-between">
//               <div>
//                 <h1 className="text-3xl font-bold">{property.title}</h1>
//                 <p className="text-muted-foreground mt-2">
//                   {property.location.city}, {property.location.country}
//                 </p>
//               </div>
//               <Badge variant="secondary">{property.type}</Badge>
//             </div>

//             <div className="grid grid-cols-3 gap-4 mt-6">
//               <div className="flex items-center gap-2">
//                 <Icons.bed className="h-5 w-5 text-muted-foreground" />
//                 <div>
//                   <p className="text-sm text-muted-foreground">Bedrooms</p>
//                   <p className="font-semibold">{property.bedrooms}</p>
//                 </div>
//               </div>
//               <div className="flex items-center gap-2">
//                 <Icons.bath className="h-5 w-5 text-muted-foreground" />
//                 <div>
//                   <p className="text-sm text-muted-foreground">Bathrooms</p>
//                   <p className="font-semibold">{property.bathrooms}</p>
//                 </div>
//               </div>
//               <div className="flex items-center gap-2">
//                 <Icons.sun className="h-5 w-5 text-muted-foreground" />
//                 <div>
//                   <p className="text-sm text-muted-foreground">Max Guests</p>
//                   <p className="font-semibold">{property.maxGuests}</p>
//                 </div>
//               </div>
//             </div>

//             <Tabs defaultValue="description" className="mt-8">
//               <TabsList>
//                 <TabsTrigger value="description">Description</TabsTrigger>
//                 <TabsTrigger value="amenities">Amenities</TabsTrigger>
//               </TabsList>
//               <TabsContent value="description" className="mt-4">
//                 <p className="text-muted-foreground whitespace-pre-line">
//                   {property.description}
//                 </p>
//               </TabsContent>
//               <TabsContent value="amenities" className="mt-4">
//                 <div className="grid grid-cols-2 gap-4">
//                   {property.amenities.map((amenity) => (
//                     <div key={amenity} className="flex items-center gap-2">
//                       <Icons.check className="h-4 w-4 text-primary" />
//                       <span>{amenity}</span>
//                     </div>
//                   ))}
//                 </div>
//               </TabsContent>
//             </Tabs>
//           </Card>
//         </div>

//         {/* Sidebar */}
//         <div className="space-y-6">
//           {/* Price Card */}
//           <Card className="p-6">
//             <p className="text-3xl font-bold">{formatPrice(property.pricePerNight)}</p>
//             <p className="text-sm text-muted-foreground">per night</p>
//             <Button className="w-full mt-4">
//               {user ? 'Contact Owner' : 'Sign in to Contact'}
//             </Button>
//           </Card>

//           {/* Owner Card */}
//           <Card className="p-6">
//             <h3 className="font-semibold mb-4">Property Owner</h3>
//             <div className="space-y-4">
//               <div>
//                 <p className="text-sm text-muted-foreground">Name</p>
//                 <p className="font-medium">{property.host.name}</p>
//               </div>
//               {property.host.bio && (
//                 <div>
//                   <p className="text-sm text-muted-foreground">Bio</p>
//                   <p className="font-medium">{property.host.bio}</p>
//                 </div>
//               )}
//               <div>
//                 <p className="text-sm text-muted-foreground">Member since</p>
//                 <p className="font-medium">
//                   {new Date(property.host.joinedAt).toLocaleDateString()}
//                 </p>
//               </div>
//             </div>
//           </Card>
//         </div>
//       </div>
//     </div>
//   );
// } 


import React from 'react'

const page = () => {
  return (
    <div>page</div>
  )
}

export default page