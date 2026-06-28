// lib/socket.ts
import { io, Socket } from "socket.io-client";

let socket: Socket;

export const initializeSocket = () => {
  if (!socket) {
    socket = io("http://localhost:8000", {
      withCredentials: true,
      transports: ["websocket"],
      autoConnect: false, // We'll connect manually
    });
  }
  return socket;
};

export const getSocket = () => {
  if (!socket) throw new Error("Socket not initialized");
  return socket;
};