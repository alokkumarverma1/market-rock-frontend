
import axios from "axios";

// Local backend URL
const API = import.meta.env.VITE_API_URL;

// get token
const getToken = () => localStorage.getItem("token");

// add swingStock
export const addSwingStock = async (data) => {
  const res = await axios.post(`${API}/rock/addSwing`, data,
    {
      headers: {
        Authorization: `Bearer ${getToken()}`,
      }
    }
  );
  return res;
};

// delete swing stock
export const deleteSwingStock = async (id) => {
  const res = await axios.post(`${API}/deleteSwingStock`, id,
    {
      headers: {
        Authorization: `Bearer ${getToken()}`,
      }
    }
  );
  return res;
};

// add index price
export const AddIndexData = async (data) => {
  const res = await axios.post(`${API}/rock/addIndex`, data,
    {
      headers: {
        Authorization: `Bearer ${getToken()}`,
      }
    }
  );
  return res;
};

// update index profit result
export const updateIndexProfit = async (data) => {
  const res = await axios.post(`${API}/rock/updateIndexProfit`, data,
    {
      headers: {
        Authorization: `Bearer ${getToken()}`,
      }
    }
  );
  return res;
};

// add post
export const AddPost = async (data) => {
  const res = await axios.post(`${API}/rock/addPost`, data,
    {
      headers: {
        Authorization: `Bearer ${getToken()}`,
      }
    }
  );
  return res;
};
