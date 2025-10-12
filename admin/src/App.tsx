
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Page from './app/dashboard/page'
// import UserPage from './pages/users/userPage'
import { SectionCards } from './components/section-cards'
import PropertyPage from './pages/properties/Properties'
import PaymentsPage from './pages/payments/Payment'
import BookingsPage from './pages/bookings/Bookings'
import ReportsPage from './pages/reports/Report'
import UserPage from './pages/users/UserPage'
import PropertyDetails from './pages/properties/propertyPage.tsx/propertyDetail'
import BookingDetails from './pages/bookings/BookingDetails'
import OverviewQuickActions from './components/QuickAction'
import EditPropertyPage from './pages/properties/EditProperty'
import EditBookingPage from './pages/bookings/EditBookings'
const route = createBrowserRouter([
  {
    path: "/", element: <Page />, children: [
      {
        index: true, element: <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              <SectionCards />
              <div className="px-4 lg:px-6">
               <OverviewQuickActions/>
              </div>
            </div>
          </div>
        </div>
      },
      { path: "users", element: <UserPage /> },
      { path: "properties", element: <PropertyPage />, 
      },
      {path:"properties/edit/:id",element:<EditPropertyPage/>},
       { path: "properties/:id", element: <PropertyDetails/> },
      { path: "payments", element: <PaymentsPage /> },

      { path: "bookings", element: <BookingsPage /> },
      {path:"bookings/edit/:id",element:<EditBookingPage/>}, 
      { path:"bookings/:id",element:<BookingDetails/>},
      { path: "reports", element: <ReportsPage /> }
    ]
  }
])
function App() {

  return (
    <RouterProvider router={route} />
  )
}

export default App
