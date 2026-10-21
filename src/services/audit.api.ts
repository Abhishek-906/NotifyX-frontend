import axios from "axios"
const BASE_URL = import.meta.env.VITE_BASE_URL;

export const getAudit= async()=>{
        const token = localStorage.getItem('token');
        const res = await axios.get(`${BASE_URL}/audit/recent`, {
            headers: {
            Authorization: `Bearer ${token}`
        }
        }) ;
        return res;
} 