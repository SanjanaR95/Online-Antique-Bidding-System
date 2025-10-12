// src/socket.js
import { io } from "socket.io-client";

// Read the Socket.IO server URL from your Vite env.
// Falls back to localhost:8000 if not set.
const socketURL = import.meta.env.VITE_SOCKET_URL || "http://localhost:8000";

// Use cookies for auth (withCredentials: true)
const socket = io(socketURL, {
  withCredentials: true,
});

export default socket;
