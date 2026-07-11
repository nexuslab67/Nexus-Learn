"use client";

import { io, type Socket } from "socket.io-client";
import { AUTH_TOKEN_KEY } from "@/src/lib/api/client";

const REMOTE_SOCKET_URL = "https://nexus-learn-backend-dpl2.onrender.com"
const LOCAL_SOCKET_URL = "http://localhost:5000";
const SOCKET_URL = LOCAL_SOCKET_URL;

export type NexusSocket = Socket;

function isBrowser() {
  return typeof window !== "undefined";
}

export function getSocketUrl() {
  const configuredUrl = process.env.NEXT_PUBLIC_SOCKET_URL?.trim();

  if (configuredUrl) {
    return configuredUrl.replace(/\/$/, "");
  }

  if (process.env.NODE_ENV === "development") {
    return SOCKET_URL;
  }

  throw new Error("NEXT_PUBLIC_SOCKET_URL is not configured.");
}

export function getSocketAuthToken() {
  if (!isBrowser()) {
    return null;
  }

  return window.localStorage.getItem(AUTH_TOKEN_KEY);
}

export function createSocketClient() {
  if (!isBrowser()) {
    return null;
  }

  const token = getSocketAuthToken();
  const bearerToken = token ? `Bearer ${token}` : undefined;

  return io(getSocketUrl(), {
    autoConnect: false,
    reconnection: true,
    reconnectionAttempts: 5,
    reconnectionDelay: 2000,
    transports: ["polling", "websocket"],
    auth: token ? { token: bearerToken } : undefined,
    query: token ? { token } : undefined,
  });
}
