import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL, // e.g. http://localhost:8000/api/v1
  withCredentials: true,
});

// Attach auth token (if you store JWT on login)
api.interceptors.request.use((config) => {
  try {
    const ls = localStorage.getItem("user");
    if (ls) {
      const user = JSON.parse(ls);
      if (user?.token) {
        config.headers.Authorization = `Bearer ${user.token}`;
      }
    }
  }catch{
  return config;
  }
});

export default api;
