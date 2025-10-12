import dotenv from "dotenv";
import http from "http";
import { Server } from "socket.io";
import { app } from "./app.js";
import connectDB from "./db/index.js";
import { socketIoConnectioin } from "./socketio/socketio.js";

dotenv.config(); // loads Backend/.env

// Create HTTP server and attach Socket.IO
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    credentials: true,
  },
});

// Expose io globally to your socket module if you depend on it there
global.io = io;

// Connect to MongoDB, then start the server
(async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 8000;
    server.listen(PORT, () => {
      console.log(`✅ Server is running on port ${PORT}`);
    });

    // initialize socket handlers
    socketIoConnectioin(io);

  } catch (err) {
    console.error("❌ Failed to start server:", err?.message || err);
    process.exit(1);
  }
})();

export { io, server };
