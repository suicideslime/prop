import { AppError } from "@/utils/AppError"
import { toast } from "react-toastify"

 export const fetchBanks = async ()=>{
   try{
    const res = await fetch(`${process.env.NEXT_PUBLIC_BANK_ENDPOINT}`,
        {
            headers:{
                Authorization: `Bearer ${process.env.NEXT_PUBLIC_PAYSTACK_SECRET_KEY}`
            }
    })
    const response =  await res.json()
    if(response.status){
        return response.data
    }
   }catch(err){
       toast.error("bank code request failed")
       throw new AppError("could not retrieve bank code from paystack",404)
   }
      










}