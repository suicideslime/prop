// "use client";
// import { Home, Heart, Calendar, PieChart, User } from 'lucide-react';
// import DashboardNav from "@/components/DashboardNav";
// import { useAuth } from "@/contexts/AuthContext";
// import { useQuery } from "@tanstack/react-query";

// const Dashboard = () => {
//   const { user } = useAuth();
  
//   // Check if user is a homeowner
//   const { data: isHomeowner } = useQuery({
//     queryKey: ["isHomeowner", user?.id],
//     queryFn: async () => {
//       if (!user?.id) return false;
//       // TODO: Implement backend integration to check if user is a homeowner
//       return false;
//     },
//     enabled: !!user?.id,
//   });

//   return (
//     <div className="flex min-h-screen bg-gray-50">
//       <aside className="hidden md:block">
//         <DashboardNav />
//       </aside>
//       <main className="flex-1 flex flex-col">
//         <div className="md:hidden">
//           <DashboardNav />
//         </div>
//         <section className="p-6 max-w-3xl mx-auto w-full">
//           <h1 className="text-2xl font-bold mb-4">Welcome to Your Dashboard</h1>
//           <p className="text-gray-600 mb-6">Manage your properties, saved listings, and account settings in one place.</p>
//           <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
//             <div className="bg-white rounded-xl shadow px-6 py-8 flex flex-col items-center justify-center">
//               <span className="text-propitious-primary bg-propitious-primary/10 p-4 rounded-full mb-4">
//                 <Home className="h-7 w-7" />
//               </span>
//               <h2 className="font-semibold mb-2">Your Properties</h2>
//               <p className="mb-4 text-center text-gray-500 text-sm">View and manage properties you've listed for rent or sale.</p>
//               <a href="/my-properties" className="text-sm text-propitious-primary font-medium hover:underline">Go to My Properties</a>
//             </div>
//             <div className="bg-white rounded-xl shadow px-6 py-8 flex flex-col items-center justify-center">
//               <span className="text-propitious-secondary bg-propitious-secondary/10 p-4 rounded-full mb-4">
//                 <Heart className="h-7 w-7" />
//               </span>
//               <h2 className="font-semibold mb-2">Saved Properties</h2>
//               <p className="mb-4 text-center text-gray-500 text-sm">See the properties you've bookmarked or are interested in.</p>
//               <a href="/saved" className="text-sm text-propitious-secondary font-medium hover:underline">View Saved</a>
//             </div>
//             <div className="bg-white rounded-xl shadow px-6 py-8 flex flex-col items-center justify-center">
//               <span className="text-green-600 bg-green-100 p-4 rounded-full mb-4">
//                 <Calendar className="h-7 w-7" />
//               </span>
//               <h2 className="font-semibold mb-2">Bookings</h2>
//               <p className="mb-4 text-center text-gray-500 text-sm">Manage your property viewings and booking requests.</p>
//               <a href="/bookings" className="text-sm text-green-600 font-medium hover:underline">View Bookings</a>
//             </div>
//           </div>
          
//           {isHomeowner && (
//             <div className="mt-8">
//               <h2 className="text-xl font-semibold mb-4">Host Tools</h2>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//                 <div className="bg-white rounded-xl shadow px-6 py-8 flex flex-col items-center justify-center">
//                   <span className="text-purple-600 bg-purple-100 p-4 rounded-full mb-4">
//                     <PieChart className="h-7 w-7" />
//                   </span>
//                   <h2 className="font-semibold mb-2">Host Dashboard</h2>
//                   <p className="mb-4 text-center text-gray-500 text-sm">View analytics and insights for your properties.</p>
//                   <a href="/host-dashboard" className="text-sm text-purple-600 font-medium hover:underline">Go to Host Dashboard</a>
//                 </div>
//                 <div className="bg-white rounded-xl shadow px-6 py-8 flex flex-col items-center justify-center">
//                   <span className="text-blue-600 bg-blue-100 p-4 rounded-full mb-4">
//                     <User className="h-7 w-7" />
//                   </span>
//                   <h2 className="font-semibold mb-2">Host Profile</h2>
//                   <p className="mb-4 text-center text-gray-500 text-sm">Update your host profile and preferences.</p>
//                   <a href="/profile" className="text-sm text-blue-600 font-medium hover:underline">Update Profile</a>
//                 </div>
//               </div>
//             </div>
//           )}
//         </section>
//       </main>
//     </div>
//   );
// }; 

// export default Dashboard; 