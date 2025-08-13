import { useQuery } from "@tanstack/react-query";
import { fetchBanks } from "@/services/fetchBankCode";
import { AppError } from "@/utils/AppError"
import { toast } from "react-toastify";

export const useFetchBank = () =>{
        return(
            useQuery({
                queryKey:['fetchBank'],
                queryFn:async()=>{
                    try{
                        const data = await fetchBanks()
                        return data
                    }catch(err){
                        toast.error("unable to fetch bank available banks")
                        throw new  AppError(err,404)
                    }
                },
                staleTime:Infinity,
                refetchOnWindowFocus:false,
                refetchInterval:false,
                refetchOnReconnect:false,
            })
        ) 
}   