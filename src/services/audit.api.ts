import axios from "axios"
const BASE_URL = import.meta.env.VITE_BASE_URL;

export const getAudit = async (page = 1, limit = 5,  action?:string, from?:string, to?:string) => {
        const token = localStorage.getItem('token');
        const res = await axios.get(`${BASE_URL}/audit`, {
            params: { page, limit, action, from, to },
            headers: {
            Authorization: `Bearer ${token}`
        }
        }) ;
        return res;
} 
