"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  createSocketClient,
  getSocketAuthToken,
  type NexusSocket,
} from "./socket-client";

export interface SocketContextValue {
  socket: NexusSocket | null;
  isConnected: boolean;
  connectionError: string | null;
  connect: () => void;
  disconnect: () => void;
}

export const SocketContext = createContext<SocketContextValue | undefined>(
  undefined,
);

export function SocketProvider({ children }: { children: ReactNode }) {
  const socketRef = useRef<NexusSocket | null>(null);
  const authTokenRef = useRef<string | null>(null);
  const detachListenersRef = useRef<() => void>(() => {});
  const [socket, setSocket] = useState<NexusSocket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [connectionError, setConnectionError] = useState<string | null>(null);

  const attachSocketListeners = useCallback((nextSocket: NexusSocket | null) => {
    if (!nextSocket) {
      return () => {};
    }

    const handleConnect = () => {
      if (process.env.NODE_ENV === "development") {
        console.info("[Arena socket] Connected", { socketId: nextSocket.id });
      }
      setIsConnected(true);
      setConnectionError(null);
    };

    const handleDisconnect = () => {
      setIsConnected(false);
    };

    const handleConnectError = (error: Error) => {
      setIsConnected(false);
      setConnectionError(error.message);
    };

    nextSocket.on("connect", handleConnect);
    nextSocket.on("disconnect", handleDisconnect);
    nextSocket.on("connect_error", handleConnectError);

    return () => {
      nextSocket.off("connect", handleConnect);
      nextSocket.off("disconnect", handleDisconnect);
      nextSocket.off("connect_error", handleConnectError);
      setIsConnected(false);
    };
  }, []);

  useEffect(() => {
    try {
      const nextSocket = createSocketClient();
      socketRef.current = nextSocket;
      authTokenRef.current = getSocketAuthToken();
      setSocket(nextSocket);
      detachListenersRef.current = attachSocketListeners(nextSocket);
    } catch (error) {
      setConnectionError(
        error instanceof Error
          ? error.message
          : "Unable to initialize Arena connection.",
      );
    }

    return () => {
      detachListenersRef.current();
      socketRef.current?.disconnect();
      socketRef.current = null;
      detachListenersRef.current = () => {};
      setSocket(null);
      setIsConnected(false);
    };
  }, [attachSocketListeners]);

  const connect = useCallback(() => {
    try {
      const latestToken = getSocketAuthToken();
      const currentSocket = socketRef.current;

      if (currentSocket && authTokenRef.current === latestToken) {
        currentSocket.connect();
        return;
      }

      detachListenersRef.current();
      detachListenersRef.current = () => {};
      currentSocket?.disconnect();

      const nextSocket = createSocketClient();
      socketRef.current = nextSocket;
      authTokenRef.current = latestToken;
      setSocket(nextSocket);

      if (!nextSocket) return;

      detachListenersRef.current = attachSocketListeners(nextSocket);
      nextSocket.connect();
    } catch (error) {
      setIsConnected(false);
      setConnectionError(
        error instanceof Error
          ? error.message
          : "Unable to initialize Arena connection.",
      );
    }
  }, [attachSocketListeners]);

  const disconnect = useCallback(() => {
    socketRef.current?.disconnect();
  }, []);

  const value = useMemo(
    () => ({ socket, isConnected, connectionError, connect, disconnect }),
    [connect, connectionError, disconnect, isConnected, socket],
  );

  return (
    <SocketContext.Provider value={value}>{children}</SocketContext.Provider>
  );
}
