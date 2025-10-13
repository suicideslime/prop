import api from "../api"

export const getAllBookings = async () =>{
    const response = await api.get("/admin/bookings")
        console.log(response.data)

    return response.data    
   
}
export const deleteBookings = async(id:string)=>{
    const response  = await api.delete(`${import.meta.env.VITE_PUBLIC_ENDPOINT}/admin/bookings/${id}`)
    return response.data
}