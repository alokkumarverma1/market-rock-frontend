
import axios from "axios";
import { jwtDecode } from "jwt-decode";


const API = import.meta.env.VITE_API_URL;

// check user role
export const role = ()=>{
const token = localStorage.getItem("token");
if(!token){
    return null;
}
const data = jwtDecode(token);
return data.role;
}


// login
export const login= async(data)=>{
const res = await axios.post(`${API}/user/login`,data,
    { headers:{"Content-Type": "text/plain"} }
    )
 return res.data;
}

// register
export const register = async(data)=>{
    const res = await axios.post(`${API}/user/register`,data);
     localStorage.setItem("token", res.data.token)
    return true ? res.data.status == "sucess" : false;
}
