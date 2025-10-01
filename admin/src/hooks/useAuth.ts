import React from "react"
import  AuthContext from "@/context/authContext"
export const useAuth = ()=>{
    const ctx = React.useContext(AuthContext)
    if (!ctx){
        throw new Error("useAuth  used outside AuthProvider")
    }
    return ctx
}