import React from "react"
 import { useQuery } from "@tanstack/react-query"
 import { getAnalytics } from "@/services/analyticsService/analytics"

 type AnalyticsContextProps ={
   analyticsData:any
 }
 const AnalyticsContext = React.createContext<AnalyticsContextProps |undefined>(undefined)
export const AnalyticsProvider = ({children}:{children:React.ReactNode})=>{
        const {data:analyticsData}= useQuery({
            queryKey:["analytics"],
           queryFn:()=>getAnalytics("2023-01-01","2024-12-31")
             ,
            retry:false
        })

    return (
        <AnalyticsContext.Provider value={{
            analyticsData
        }}>
            {children}
        </AnalyticsContext.Provider>
    )
}
export default AnalyticsContext