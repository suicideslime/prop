import api from "../api";
 export const getAnalytics = async (from:string,to:string) => {
    const response = await api.get("/admin/analytics", {
        params:{
            from,to
        }})
        return response.data
    }

   
