import { api } from "@/services/api";

export const verifyPayment = async (reference: string) => {
    const res = await api.get(
      `${process.env.NEXT_PUBLIC_ENDPOINT}/payment/verifyResponse`,
      {
        params: { reference }
      }
    );
    const response = res.data
    console.log(response)
    if (response){
        const {booking_id,status }= response.statusObject
        console.log(status)
        
         if(status ==="completed"){
            
            await api.put(
                `${process.env.NEXT_PUBLIC_ENDPOINT}/bookings/updateStatus`,
                { booking_id,status:"Booked" },
                {
                  headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                  },
                }
              );
              
         }
         
    }
        
    return response;
  };
  