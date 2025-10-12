import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

const getAllUsers = async () => {
  const response = await axios.get(`${API_URL}/users`, { withCredentials: true });
  return response.data;
};

const getUserById = async (id) => {
  const response = await axios.get(`${API_URL}/users/${id}`, { withCredentials:true });
  return response.data.data.user;
};

const updateUserById = async (data) => {
  const response = await axios.put(`${API_URL}/users/update-user/${data.id}`, data.data, { withCredentials:true });
  return response.data.data.user;
};

const deleteUserById = async (id) => {
  const response = await axios.delete(`${API_URL}/users/${id}`, { withCredentials:true });
  return response.data;
};

const getTopSellers = async () => {
  const response = await axios.get(`${API_URL}/users/top-sellers`, { withCredentials:true });
  return response.data.data;
};

const userService = {
  getAllUsers,
  getUserById,
  updateUserById,
  deleteUserById,
  getTopSellers,
};

export default userService;
