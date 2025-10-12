import api from "../api"

export const getAllProperty = async()=>{
    const response  = await api.get(`${import.meta.env.VITE_PUBLIC_ENDPOINT}/admin/properties`)
    return response.data 

}
export const deleteProperty = async(id:string)=>{
    const response  = await api.delete(`${import.meta.env.VITE_PUBLIC_ENDPOINT}/admin/properties/${id}`)
    return response.data
}
export const getPropertyById = async(id:string)=>{
    const response  = await api.get(`${import.meta.env.VITE_PUBLIC_ENDPOINT}/admin/properties/${id}`)
    return response.data
}