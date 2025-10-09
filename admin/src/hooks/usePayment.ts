import React from "react"
import  PaymentsContext from "@/context/paymentsContext"
export const usePayment = ()=>{
    const ctx = React.useContext(PaymentsContext)
    if (!ctx){
        throw new Error("usePayment  used outside PaymentProvider")
    }
    return ctx
}
