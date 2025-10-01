import UsersContext from "@/context/usersContext"
import React from "react"
export const useUsers = ()=>{
    const ctx = React.useContext(UsersContext)
    if (!ctx){
        throw new Error("useBookings  used outside BookingsProvider")
    }
    return ctx
}