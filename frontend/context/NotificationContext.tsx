import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useSocket } from "./SocketProvider";
import axios from "axios";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";

interface Notification {
  _id: string;
  userId: string;
  message: string;
  type: "info" | "warning" | "success" | "error";
  link?: string;
  read: boolean;
  timeStamp: Date;
}

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  fetchNotifications: () => Promise<void>;
  markAsRead: (id: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

const NotificationContext = createContext<NotificationContextType | undefined>(
  undefined
);

export const NotificationProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { socket, isConnected } = useSocket();
  const user = useSelector((state: RootState) => state.auth.user);
  const soundRef = useRef<HTMLAudioElement>(null);
  const [soundInitialized, setSoundInitialized] = useState(false);

  useEffect(() => {
    const handleFirstInteraction = () => {
      if (soundRef.current && !soundInitialized) {
        soundRef.current.src = "/sounds/message-sound-effect.mp3";
        soundRef.current.volume = 0.5;
        soundRef.current.muted = false;

        soundRef.current
          .play()
          .then(() => {
            soundRef.current?.pause();
            soundRef.current!.currentTime = 0; // Reset to beginning
            setSoundInitialized(true);
          })
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          .catch((err) => {});
      } else if (soundInitialized) {
        console.log("Sound already initialized.");
      }

      if (soundInitialized) {
        window.removeEventListener("click", handleFirstInteraction);
        window.removeEventListener("keydown", handleFirstInteraction);
      }
    };

    window.addEventListener("click", handleFirstInteraction, { once: true });
    window.addEventListener("keydown", handleFirstInteraction, { once: true });

    return () => {
      window.removeEventListener("click", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
    };
  }, [soundInitialized]);

  useEffect(() => {
    socket?.emit("joinUserRoom", user?._id);

    const handleNewNotification = (notification: Notification) => {
      if (soundInitialized && soundRef.current) {
        soundRef.current.currentTime = 0;
        soundRef.current.play().catch((err) => {
          console.error("Failed to play notification sound:", err);
        });
      }
      setNotifications((prev) => [notification, ...prev]);
      setUnreadCount((prev) => prev + 1);
    };

    socket?.on("new-notification", handleNewNotification);

    return () => {
      socket?.off("new-notification", handleNewNotification);
    };
  }, [socket, isConnected, user?._id, soundInitialized, user]); // Add soundInitialized to dependencies

  useEffect(() => {
    fetchNotifications();
  }, []); // Run once on component mount

  const fetchNotifications = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const { data } = await axios.get<{ data: Notification[] }>(
        `${process.env.NEXT_PUBLIC_API_URL}/notifications`,
        { withCredentials: true }
      );
      setNotifications(data.data);
      setUnreadCount(data.data.filter((n) => !n.read).length);
    } catch (err) {
      setError(
        axios.isAxiosError(err)
          ? err.response?.data?.message || "Failed to fetch notifications"
          : "An unknown error occurred"
      );
      console.error("Failed to fetch notifications:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const markAsRead = async (id: string) => {
    try {
      await axios.patch(
        `${process.env.NEXT_PUBLIC_API_URL}/notifications/${id}/read`,
        {},
        { withCredentials: true }
      );
      setNotifications((prev) =>
        prev.map((n) => (n._id === id ? { ...n, read: true } : n))
      );
      setUnreadCount((prev) => (prev > 0 ? prev - 1 : 0));
    } catch (err) {
      console.error("Failed to mark notification as read:", err);
      throw err;
    }
  };

  const markAllAsRead = async () => {
    try {
      await axios.patch(
        `${process.env.NEXT_PUBLIC_API_URL}/notifications/read-all`,
        {},
        { withCredentials: true }
      );
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
      setUnreadCount(0);
    } catch (err) {
      console.error("Failed to mark all as read:", err);
      throw err;
    }
  };

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        fetchNotifications,
        markAsRead,
        markAllAsRead,
        isLoading,
        error,
      }}
    >
      {/* Add the audio element here, but keep it hidden */}
      <audio ref={soundRef} preload="auto" style={{ display: "none" }} />
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error(
      "useNotifications must be used within a NotificationProvider"
    );
  }
  return context;
};
