import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const getCartItems = async () => {
  const response = await axios.get(`${API_URL}/cart`, { withCredentials: true });
  return response.data.data;
};

export const deleteCartItem = async (id) => {
  const response = await axios.delete(`${API_URL}/cart/${id}`, { withCredentials: true });
  return response.data.data;
};

const cartService = {
  getCartItems,
  deleteCartItem
};

export default cartService;
