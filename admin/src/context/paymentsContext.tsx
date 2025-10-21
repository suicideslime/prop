
import React from "react"
import type {ReactNode} from "react"
import { useQuery } from "@tanstack/react-query"
import { getAllPayments } from "@/services/paymentService/payment"
import type {PaymentPropsType}  from "@/types/payment"



 const PaymentsContext = React.createContext<PaymentPropsType| undefined>(undefined)
export const PaymentsProvider = ({children}:{children:ReactNode}) => {
    const {data:allPayments,isLoading,error} = useQuery({
        queryKey:["payments"],
        queryFn:async ()=> getAllPayments(),
        retry:false
    })
    
    return <PaymentsContext.Provider value={{
        allPayments,isLoading,error
    }}>
        {children}
    </PaymentsContext.Provider>     

}
export default PaymentsContext