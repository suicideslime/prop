import api from "../api"

export const getAllBookings = async () =>{
    const response = await api.get("/admin/bookings")
        console.log(response.data)

    return response.data    
   
}