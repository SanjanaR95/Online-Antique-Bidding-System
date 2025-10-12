import { io } from "socket.io-client";
import axios from "./axios"; // correct relative path inside utils/

let socket = null;

export function getSocket() {
  if (socket) return socket;

  const base = import.meta.env.VITE_SOCKET_URL || "http://localhost:8000";

  // (Optional) hit backend to ensure cookies/session are set before connecting
  axios.get("/users/current-user").catch(() => {});

  socket = io(base, { withCredentials: true });
  return socket;
}
