import React from "react"
import AnalyticsContext from "@/context/analyticContext"
export const useAnalytics =()=>{
    const ctx = React.useContext(AnalyticsContext)
    if(!ctx) throw new Error("useAnalytics must be used within AnalyticsProvider");
        return ctx
}