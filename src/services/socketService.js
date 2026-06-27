// src/services/socketService.js
import { io } from "socket.io-client";

// Points to your active backend server instance hosting the socket engine
const BACKEND_WS_URL = "https://nexus-learn-backend-dpl2.onrender.com";

export const initializeGlobalSocket = () => {
  // If a connection instance already exists, skip creating another one
  if (window.socket) return window.socket;

  const token = localStorage.getItem("nexus_auth_token");
  if (!token) {
    console.log("🔒 No token found. Postponing real-time socket initialization.");
    return null;
  }

  console.log("🔌 Initializing Master WebSocket link context...");

  // Establish connection with fallback transport configurations
  const socket = io(BACKEND_WS_URL, {
  transports: ["polling", "websocket"], // 🔄 Start with polling to safely pass credentials, then upgrade
  autoConnect: true,
  reconnection: true,
  reconnectionAttempts: 5,
  reconnectionDelay: 2000,
  auth: {
    token: `Bearer ${token}`
  },
  query: {
    token: `Bearer ${token}`
  },
  transportOptions: {
    polling: {
      extraHeaders: {
        authorization: `Bearer ${token}`
      }
    },
    websocket: {
      extraHeaders: {
        authorization: `Bearer ${token}`
      }
    }
  }
});

  socket.on("connect", () => {
    console.log(`✅ Live Socket Connected Successfully! Session ID: [${socket.id}]`);
  });

  socket.on("connect_error", (error) => {
    console.error("❌ Socket Connection Failure Boundary:", error.message);
  });

  // Attach to global window scope so it's instantly accessible everywhere
  window.socket = socket;

  return socket;
};