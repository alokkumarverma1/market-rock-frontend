import axios from "axios";

// add swingStock
export const addSwingStock = async (data)=>{
  const res = await axios.post("https://market-rock-backend-4.onrender.com/rock/addSwing",data );
  return res.data;
}

// delete swing stock 
export const deleteSwingStock = async(id)=>{
  const res = await axios.post("https://market-rock-backend-4.onrender.com/deleteSwingStock" , id)
    return res.data;
}

// add index price
export const AddIndexData= async(data)=>{
  const res = await axios.post("https://market-rock-backend-4.onrender.com/rock/addIndex", data);
    return res.data;
}

// update index proit result
export const updateIndexProfit =async (data)=>{
const res = axios.post("https://market-rock-backend-4.onrender.com/rock/updateIndexProfit",data )
  return res.data;
}


// add post
export const AddPost= async(data)=>{
  const res = await axios.post("https://market-rock-backend-4.onrender.com/rock/addPost", data);
    return res.data;
}

