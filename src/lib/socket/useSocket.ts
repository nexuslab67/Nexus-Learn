"use client";

import { useContext, useEffect } from "react";
import { SocketContext } from "./SocketProvider";

export function useSocket() {
  const context = useContext(SocketContext);

  if (!context) {
    throw new Error("useSocket must be used within a SocketProvider.");
  }

  return context;
}

export function useSocketEvent<TPayload>(
  eventName: string,
  handler: (payload: TPayload) => void,
) {
  const { socket } = useSocket();

  useEffect(() => {
    if (!socket) {
      return undefined;
    }

    socket.on(eventName, handler);

    return () => {
      socket.off(eventName, handler);
    };
  }, [eventName, handler, socket]);
}
