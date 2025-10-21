import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App"
import "./index.css"
import { AuthProvider } from "./context/authContext"
import { UsersProvider } from "./context/usersContext"
import { BookingsProvider } from "./context/bookingsContext"
import { PaymentsProvider } from "./context/paymentsContext"
// import { PropertyProvider } from "./context/PropertyContext"
import { QueryClientProvider } from "@tanstack/react-query"
import { QueryClient } from "@tanstack/react-query"
import { PropertyProvider } from "./context/PropertyContext"
import {AnalyticsProvider} from "./context/analyticContext"
import { BrowserRouter } from "react-router-dom"
import { SidebarProvider } from "./context/sideBarContext"
const queryClient =new QueryClient()
const params = new URLSearchParams(window.location.search)
const token = params.get("token")
if(token){
  localStorage.setItem("token",token)
  window.history.replaceState({},document.title,window.location.pathname)
}
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
     <SidebarProvider>
        <UsersProvider>
          <AnalyticsProvider>
          <PropertyProvider>
          <BookingsProvider>
            <PaymentsProvider>
   <App/>
   </PaymentsProvider>
   </BookingsProvider>
   </PropertyProvider>
   </AnalyticsProvider>
   </UsersProvider>
   </SidebarProvider>
   </AuthProvider>
   </QueryClientProvider>
  
  </React.StrictMode>
)


