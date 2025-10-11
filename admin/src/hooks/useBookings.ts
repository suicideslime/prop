import React from "react"
import BookingsContext  from "@/context/bookingsContext"
export const useBookings = ()=>{
    const ctx = React.useContext(BookingsContext)
    if (!ctx){
        throw new Error("useBookings  used outside BookingsProvider")
    }
    return ctx
}