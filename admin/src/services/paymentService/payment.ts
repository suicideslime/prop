import api from "../api"

export const getAllPayments = async()=>{
    const res = await api.get("")
    return res.data
}