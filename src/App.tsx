// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
// import { AuthProvider } from './contexts/AuthContext';
// import { SubscriptionProvider } from './contexts/SubscriptionContext';
// import { NotificationProvider } from './contexts/NotificationContext';
// import { ToastProvider } from '@/hooks/use-toast';
// import { TooltipProvider } from '@/components/ui/tooltip';
// import Header from './components/ui/h';
// import Footer from './components/Footer';
// import Index from '../frontend/src/components/pages/Index';
// import Properties from '../frontend/src/components/pages/Properties';
// // import PropertyDetail from '../frontend/src/components/pages/PropertyDetail';
// import Dashboard from '../frontend/src/components/pages/Dashboard';
// import HostDashboard from '../frontend/src/components/pages/HostDashboard';
// import AnalyticsDashboard from '../frontend/src/components/pages/AnalyticsDashboard';
// import AdminDashboard from '../frontend/src/components/pages/AdminDashboard';
// import Bookings from '../frontend/src/components/pages/Bookings';
// import Subscriptions from '../frontend/src/components/pages/Subscriptions';
// import ListProperty from '../frontend/src/components/pages/ListProperty';
// import Profile from '../frontend/src/components/pages/Profile';
// import NotFound from '../frontend/src/components/pages/NotFound';
// import Saved from '../frontend/src/components/pages/Saved';
// import Messages from '../frontend/src/components/pages/Messages';
// import MyProperties from '../frontend/src/components/pages/MyProperties';
// import UserVerification from '../frontend/src/components/pages/UserVerification';
// import PaymentVerification from '../frontend/src/components/pages/PaymentVerification';
// import Notifications from '../frontend/src/components/pages/Notifications';
// import { Toaster } from './components/ui/toaster';
// import { Toaster as Sonner } from '@/components/ui/sonner';
// import AuthGuard from '../frontend/src/components/auth/AuthGuard';
// import Login from '../frontend/src/components/pages/Login';
// import Signup from '../frontend/src/components/pages/Signup';
// import ForgotPassword from '../frontend/src/components/pages/ForgotPassword';
// import PropertiesList from "../frontend/src/components/pages/PropertiesList";
// // ...


// // Create a new QueryClient instance
// const queryClient = new QueryClient();

// const AppContent: React.FC = () => {
//   return (
    
//     <Router>
     
//         <div className="flex flex-col min-h-screen">
//           <Header />
//           <div className="flex-1">
//             <Routes>
//               <Route path="/" element={<Index />} />
//               <Route path="/properties" element={<Properties />} />
//               <Route path="/property/:id" element={<PropertyDetail />} />
//               <Route path="/subscriptions" element={<Subscriptions />} />
//               <Route path="/payment/verify" element={<PaymentVerification />} />
//               <Route path="/properties" element={<PropertiesList />} />
//               <Route path="/verify-payment/:transactionRef" element={<PaymentVerification />} />
//               <Route path="/dashboard" element={
//                 <AuthGuard>
//                   <Dashboard />
//                 </AuthGuard>
//               } />
//               <Route path="/my-properties" element={
//                 <AuthGuard>
//                   <MyProperties />
//                 </AuthGuard>
//               } />
//               <Route path="/host-dashboard" element={
//                 <AuthGuard>
//                   <HostDashboard />
//                 </AuthGuard>
//               } />
//               <Route path="/analytics" element={
//                 <AuthGuard>
//                   <AnalyticsDashboard />
//                 </AuthGuard>
//               } />
//               <Route path="/admin" element={
//                 <AuthGuard>
//                   <AdminDashboard />
//                 </AuthGuard>
//               } />
//               <Route path="/admin-dashboard" element={<AdminDashboard />} />
//               <Route path="/saved" element={
//                 <AuthGuard>
//                   <Saved />
//                 </AuthGuard>
//               } />
//               <Route path="/profile" element={
//                 <AuthGuard>
//                   <Profile />
//                 </AuthGuard>
//               } />
//               <Route path="/list-property" element={
//                 <AuthGuard>
//                   <ListProperty />
//                 </AuthGuard>
//               } />
//               <Route path="/bookings" element={
//                 <AuthGuard>
//                   <Bookings />
//                 </AuthGuard>
//               } />
//               <Route path="/messages" element={
//                 <AuthGuard>
//                   <Messages />
//                 </AuthGuard>
//               } />
//               <Route path="/notifications" element={
//                 <AuthGuard>
//                   <Notifications />
//                 </AuthGuard>
//               } />
//               <Route path="/verification" element={<UserVerification />} />
//               <Route path="/login" element={<Login />} />
//               <Route path="/signup" element={<Signup />} />
//               <Route path="/forgot-password" element={<ForgotPassword />} />
//               <Route path="*" element={<NotFound />} />
//             </Routes>
//           </div>
//           <Footer />
//         </div>
//     </Router>
//   );
// };

// const App: React.FC = () => {
//   return (
//     <QueryClientProvider client={queryClient}>
//       <TooltipProvider>
//         <ToastProvider>
//           <SubscriptionProvider>
//             <NotificationProvider>
//               <Toaster />
//               <Sonner />
//               <AuthProvider>
//                  <AppContent />
//               </AuthProvider>
//             </NotificationProvider>
//           </SubscriptionProvider>
//         </ToastProvider>
//       </TooltipProvider>
//     </QueryClientProvider>
//   );
// };

// export default App;
