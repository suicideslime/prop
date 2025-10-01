import React from "react"
import type {ReactNode} from "react"
import type { PropertyPropType } from "@/types/property";
import { useQuery } from "@tanstack/react-query";
import { getAllProperty } from "@/services/propertyService/property";


 const PropertyContext = React.createContext<PropertyPropType|undefined>(undefined)
export const PropertyProvider = ({children}:{children:ReactNode}) => {
    const { data: allProperty, isLoading } = useQuery({
        queryKey: ["property"],
        queryFn: async () => getAllProperty(),
      });
    return <PropertyContext.Provider value={{
        allProperty,isLoading
    }}>
        {children}
    </PropertyContext.Provider>     

}
export default PropertyContext