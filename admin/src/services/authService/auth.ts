// import type { User } from "@/types/user"
import api from "../api"
 export  const isAdmin = async() =>{
    try{
        const response = await api.get(`${import.meta.env.VITE_PUBLIC_ENDPOINT}/auth/me`)
        return  response
    }catch{
        return null
    }
   
}