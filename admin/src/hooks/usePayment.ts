import React from "react"
import  PaymentsContext from "@/context/paymentsContext"
export const useAuth = ()=>{
    const ctx = React.useContext(PaymentsContext)
    if (!ctx){
        throw new Error("usePayment  used outside PaymentProvider")
    }
    return ctx
}
