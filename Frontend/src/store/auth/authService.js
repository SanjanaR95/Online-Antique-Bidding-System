import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL; // e.g. http://localhost:8000/api/v1

const register = async (user) => {
  const response = await axios.post(`${API_URL}/users/register`, user, { withCredentials: true });
  return response.data;
};

const login = async (user) => {
  const response = await axios.post(`${API_URL}/users/login`, user, { withCredentials: true });
  if (response.data?.data?.user) {
    localStorage.setItem("user", JSON.stringify(response.data.data.user));
  }
  return response.data;
};

const logout = async () => {
  const response = await axios.post(`${API_URL}/users/logout`, {}, { withCredentials: true });
  localStorage.removeItem('user');
  window.location.href = '/';
  return response.data;
};

const forgotPasswordSendMail = async (email) => {
  const response = await axios.post(`${API_URL}/users/forgot-password`, email);
  return response.data;
}

const resetNewPassword = async (data) => {
  const response = await axios.post(`${API_URL}/users/reset-password/${data.id}/${data.token}`, data);
  return response.data;
}

const changeCurrentPassword = async (data) => {
  const response = await axios.put(`${API_URL}/users/change-password`, data, { withCredentials:true });
  return response.data;
}

const getCurrentUser = async () => {
  const response = await axios.get(`${API_URL}/users/current-user`, { withCredentials:true });
  if (response.data?.data?.user) {
    localStorage.setItem("user", JSON.stringify(response.data.data.user));
  }
  return response.data;
}

const updateProfile = async (data) => {
  const response = await axios.put(`${API_URL}/users/update-user-profile`, data, { withCredentials:true });
  return response.data;
}

const authService = {
  register,
  login,
  logout,
  forgotPasswordSendMail,
  resetNewPassword,
  changeCurrentPassword,
  getCurrentUser,
  updateProfile
}

export default authService;
