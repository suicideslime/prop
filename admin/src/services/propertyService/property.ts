import api from "../api"

export const getAllProperty = async()=>{
    const response  = await api.get(`${import.meta.env.VITE_PUBLIC_ENDPOINT}/admin/properties`)
    return response.data
}