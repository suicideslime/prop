import React from "react"
import PropertyContext from "@/context/PropertyContext"
export const useProperties = ()=>{
    const ctx = React.useContext(PropertyContext)
    if (!ctx){
        throw new Error("useAuth  used outside BookingsProvider")
    }
    return ctx
}
