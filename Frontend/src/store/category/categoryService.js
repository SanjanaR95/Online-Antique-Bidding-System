import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const getAllCategories = async () => {
  const response = await axios.get(`${API_URL}/product-categories`);
  return response.data;
};

export const createCategory = async (data) => {
  const response = await axios.post(`${API_URL}/product-categories`, data, { withCredentials: true });
  return response.data;
};

export const getSingleCategory = async (id) => {
  const response = await axios.get(`${API_URL}/product-categories/${id}`);
  return response.data.data;
};

export const updateCategory = async (data) => {
  const response = await axios.put(`${API_URL}/product-categories/${data.id}`, data.data, { withCredentials: true });
  return response.data.data;
};

export const deleteCategory = async (id) => {
  const response = await axios.delete(`${API_URL}/product-categories/${id}`, { withCredentials: true });
  return response.data;
};

export const getCategoriesMoreDetail = async () => {
  const response = await axios.get(`${API_URL}/product-categories/detail`, { withCredentials: true });
  return response.data.data;
}

export const getTopCategories = async () => {
  const response = await axios.get(`${API_URL}/product-categories/top`, { withCredentials: true });
  return response.data.data;
};

const categoryService = {
  getAllCategories,
  createCategory,
  getSingleCategory,
  updateCategory,
  deleteCategory,
  getCategoriesMoreDetail,
  getTopCategories,
};

export default categoryService;
