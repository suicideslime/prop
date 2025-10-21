import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Page from './app/dashboard/page'
import PropertyPage from './pages/properties/Properties'
import PaymentsPage from './pages/payments/Payment'
import BookingsPage from './pages/bookings/Bookings'
import ReportsPage from './pages/reports/Report'
import UserPage from './pages/users/UserPage'
import PropertyDetails from './pages/properties/propertyPage.tsx/propertyDetail'
import BookingDetails from './pages/bookings/BookingDetails'
import EditPropertyPage from './pages/properties/EditProperty'
import EditBookingPage from './pages/bookings/EditBookings'
import HomePage from '@/pages/homepage/homePage'
import UserDetailPage from './pages/users/individualUser'
const route = createBrowserRouter([
  {
    path: "", 
    element: (
     
        <Page />
  
    ), 
    children: [
      {
        index: true, element: <HomePage/>
      },
      { path: "users", element: <UserPage /> },
      { path: "user/:id", element: <UserDetailPage/> },
      { path: "properties", element: <PropertyPage /> },
      { path: "properties/edit/:id", element: <EditPropertyPage /> },
      { path: "properties/:id", element: <PropertyDetails /> },
      { path: "payments", element: <PaymentsPage /> },
      { path: "bookings", element: <BookingsPage /> },
      { path: "bookings/edit/:id", element: <EditBookingPage /> }, 
      { path: "bookings/:id", element: <BookingDetails /> },
      { path: "reports", element: <ReportsPage /> }
    ]
  }
])

function App() {
  return <RouterProvider router={route} />
}

export default App