import api from "../api"

export const getAllPayments = async()=>{
    const res = await api.get("/admin/payments")
    return res.data.data
}