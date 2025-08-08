import {useQuery} from "@tanstack/react-query"
import { verifyPayment } from "@/services/verfyPayment"
import { AppError } from "@/utils/AppError"
    export const useConfirmPayment = (reference:string)=>{
        return useQuery({
            queryKey:['confirmPayment',reference],
            queryFn:()=>{
                if(!reference) throw new AppError("no reference was given",400)
                    return verifyPayment(reference)
            },
            enabled:!!reference,
            retry:1,
            refetchOnWindowFocus:false

        })
    }