import { initializeSocket } from "@/lib/socket";
import { createContext, useContext, useEffect, useState } from "react";

const SocketContext = createContext<{
  socket: ReturnType<typeof initializeSocket> | null;
  isConnected: boolean;
}>({
  socket: null,
  isConnected: false,
});

export const SocketProvider = ({ children }: { children: React.ReactNode }) => {
  const [socket, setSocket] = useState<ReturnType<
    typeof initializeSocket
  > | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const socketInstance = initializeSocket();
    setSocket(socketInstance);
    socketInstance.on("connection", () => {
      setIsConnected(true);
      console.log("Socket connected");
    });
    socketInstance.on("disconnect", () => {
      setIsConnected(false);
      console.log("Socket disconnected");
    });
    socketInstance.connect();
    return () => {
      socketInstance.off("connection");
      socketInstance.off("disconnect");
      socketInstance.disconnect();
    };
  }, []);

  return (
    <SocketContext.Provider value={{ socket, isConnected }}>
      {children}
    </SocketContext.Provider>
  );
};

export const useSocket = () => useContext(SocketContext);
