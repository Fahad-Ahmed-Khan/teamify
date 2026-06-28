"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  useGetAllChatsByStartupQuery,
  useUploadChatFileMutation,
} from "@/store/features/chatApi";
import { RootState } from "@/store/store";
import { ChatType } from "@/types/chat";
import React, {
  ChangeEvent,
  FormEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import { IoSendSharp } from "react-icons/io5";
import { useSelector } from "react-redux";
import { ImAttachment } from "react-icons/im";
import { useSocket } from "@/context/SocketProvider";

const formatFileSize = (bytes: number) => {
  if (!bytes) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
};

const ChatCollaboration = ({ id }: { id: string }) => {
  const { socket } = useSocket();
  const user = useSelector((state: RootState) => state.auth.user);
  const { data } = useGetAllChatsByStartupQuery(id);
  const [uploadFile, { isLoading }] = useUploadChatFileMutation();
  const [message, setMessage] = useState("");
  const [chatList, setChatList] = useState<ChatType[]>([]);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const [typingUser, setTypingUser] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const messageList = data?.data ?? [];

  useEffect(() => {
    // Initial messages from API
    setChatList(messageList);
  }, [messageList]);

  useEffect(() => {
    if (!socket) return;

    socket.emit("joinRoom", id);

    const handleNewMessage = (message: ChatType) => {
      setChatList((prev) => [...prev, message]);
    };

    const handleTypingUser = ({ user }: { user: string }) => {
      setTypingUser(user);
      setTimeout(() => setTypingUser(null), 3000); // Clear after 3s
    };

    socket.on("newMessage", handleNewMessage);
    socket.on("typing", handleTypingUser);

    return () => {
      socket.off("newMessage", handleNewMessage);
    };
  }, [id, socket]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatList]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSetMessage = (e: ChangeEvent<HTMLInputElement>) => {
    if (!socket) return;
    setMessage(e.target.value);
    socket.emit("typing", { startupId: id, user: user?.fullName });
  };

  const sendMessage = (e: FormEvent) => {
    if (!socket) return;
    e.preventDefault();
    if (!message.trim()) return;
    const data = {
      userId: user?._id,
      role: user?.role,
      startupId: id,
      link: `/skiller/collaboration/${id}`,
      message: message.trim(),
      messageType: "text",
    };
    socket.emit("sendMessage", data);
    setMessage("");
  };

  const handleUploadFile = async () => {
    if (!socket) return;
    if (!selectedFile || !user?._id) return;
    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("userId", user._id);
    formData.append("startupId", id);
    try {
      const response = await uploadFile(formData).unwrap();

      socket.emit("sendMessage", {
        userId: user._id,
        startupId: id,
        messageId: response.data._id,
        message: response.data.fileUrl.url,
        messageType: "file",
        fileName: selectedFile.name,
        fileSize: selectedFile.size,
      });

      setSelectedFile(null);
    } catch (err) {
      console.error("Failed to upload file:", err);
      // Handle error (show toast, etc.)
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-200px)] bg-secondary border p-2">
      <div className="flex-1 overflow-y-auto space-y-4 pr-2">
        {chatList.map((message) => {
          const isSender = message.senderId._id === user?._id;
          return (
            <div
              key={message._id}
              className={`flex w-full ${
                isSender ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-xs md:max-w-md lg:max-w-lg px-4 py-2 rounded-lg ${
                  isSender
                    ? "bg-primary text-white rounded-br-none"
                    : "bg-gray-200 text-gray-800 rounded-bl-none"
                }`}
              >
                {!isSender && (
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-semibold text-sm mb-1">
                      {message.senderId.fullName || "User"}
                    </p>
                    <span className="text-xs bg-gray-300 px-1.5 py-0.5 rounded-full ml-2">
                      {message.senderId.role === "investor"
                        ? "Investor"
                        : "Skiller"}
                    </span>
                  </div>
                )}

                {message.messageType === "file" ? (
                  <div className="flex flex-col">
                    <a
                      href={message.fileUrl.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${
                        isSender ? "text-slate-100" : "text-slate-600"
                      } hover:underline flex items-center gap-2`}
                    >
                      <ImAttachment className="flex-shrink-0" />
                      <span className="truncate">{message.fileName}</span>
                    </a>
                    <span
                      className={`${
                        isSender ? "text-slate-100" : "text-slate-600"
                      } text-xs text-slate-100 mt-1`}
                    >
                      {formatFileSize(message.fileSize)}
                    </span>
                  </div>
                ) : (
                  <p className="whitespace-pre-wrap break-words">
                    {message.content}
                  </p>
                )}

                <p
                  className={`text-xs mt-1 ${
                    isSender ? "text-blue-100" : "text-gray-500"
                  }`}
                >
                  {new Date(message.timestamp).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          );
        })}
        {typingUser && (
          <div className="text-sm text-gray-500 px-4 py-1 animate-pulse">
            {typingUser} is typing...
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <form className="flex items-center mt-2" onSubmit={sendMessage}>
        <div className="border flex w-full items-center">
          <div className="relative inline-block px-2">
            <Input
              className="hidden"
              type="file"
              id="file-upload"
              onChange={handleFileChange}
            />
            <label htmlFor="file-upload" className="cursor-pointer">
              <ImAttachment className="text-gray-600 hover:text-primary w-5 h-5" />
            </label>
          </div>

          {selectedFile && (
            <div className="flex-1 mx-2 truncate text-sm">
              {selectedFile.name}
            </div>
          )}

          <Input
            value={message}
            onChange={handleSetMessage}
            type="text"
            placeholder="Type your message..."
            className="border-none rounded-none focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0"
          />

          {/* Send button or upload button */}
          {selectedFile ? (
            <Button
              type="button"
              onClick={() => handleUploadFile()}
              disabled={isLoading}
              className="rounded-none px-4"
            >
              {isLoading ? `Uploading...` : "Send File"}
            </Button>
          ) : (
            <Button
              disabled={!message.trim()}
              type="submit"
              className="rounded-none px-4"
            >
              <IoSendSharp size={20} />
            </Button>
          )}
        </div>
      </form>
    </div>
  );
};

export default ChatCollaboration;
