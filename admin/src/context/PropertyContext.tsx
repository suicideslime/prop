import React from "react"
import type {ReactNode} from "react"
import type { PropertyPropType } from "@/types/property";
import { useQuery,useMutation } from "@tanstack/react-query";
import { getAllProperty } from "@/services/propertyService/property";
import {deleteProperty} from '@/services/propertyService/property';
import { useQueryClient } from "@tanstack/react-query";

 const PropertyContext = React.createContext<PropertyPropType|undefined>(undefined)
export const PropertyProvider = ({children}:{children:ReactNode}) => {
    const queryClient = useQueryClient();
    const { data: allProperty, isLoading,error } = useQuery({
        queryKey: ["property"],
        queryFn: async () => getAllProperty(),
      });

       const deletePropertyMutation = useMutation({
    mutationFn: (id: string) => deleteProperty(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
    return <PropertyContext.Provider value={{
        allProperty,isLoading,deletePropertyMutation,error
    }}>
        {children}
    </PropertyContext.Provider>     

}
export default PropertyContext