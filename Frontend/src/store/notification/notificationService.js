import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const getNotificationForUser = async () => {
  const response = await axios.get(`${API_URL}/notifications/get-notifications`, { withCredentials: true });
  return response.data;
};

export const markNotificationAsRead = async (id) => {
  const response = await axios.put(`${API_URL}/notifications/mark-as-read/${id}`, {}, { withCredentials: true });
  return response.data;
};

export const sendNewBidNotification = async (data) => {
  const response = await axios.post(`${API_URL}/notifications/send-notification`, data, { withCredentials: true });
  return response.data;
};

export const markAllNotificationsAsRead = async () => {
  const response = await axios.put(`${API_URL}/notifications/mark-all-as-read`, {}, { withCredentials: true });
  return response.data;
};

const notificationService = {
  getNotificationForUser,
  markNotificationAsRead,
  sendNewBidNotification,
  markAllNotificationsAsRead,
};

export default notificationService;
