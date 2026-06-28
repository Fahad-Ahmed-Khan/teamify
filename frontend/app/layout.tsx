"use client";

import { Geist, Geist_Mono } from "next/font/google";
import React, { FC, useEffect, useState } from "react";
import "./globals.css";
import StoreProvider from "./StoreProvider";
import { Toaster } from "react-hot-toast";
import { useLoadUserQuery } from "@/store/features/api/apiSlice";
import { SocketProvider } from "@/context/SocketProvider";
import { NotificationProvider } from "@/context/NotificationContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <html lang="en">
      {/* Always apply font classes - they're safe for both SSR and client */}
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}  suppressHydrationWarning={true}>
        <StoreProvider>
          {isMounted ? (
            <CustomLoader>
              <SocketProvider>
                <NotificationProvider>
                  <Toaster />
                  {children}
                </NotificationProvider>
              </SocketProvider>
            </CustomLoader>
          ) : (
            <div className="h-screen flex items-center justify-center">
              <div className="loader"></div>
            </div>
          )}
        </StoreProvider>
      </body>
    </html>
  );
}

interface CustomLoaderProps {
  children: React.ReactNode;
}

const CustomLoader: FC<CustomLoaderProps> = ({ children }: CustomLoaderProps) => {
  const { isLoading } = useLoadUserQuery();

  return (
    <>
      {isLoading ? (
        <div className="h-screen flex items-center justify-center">
          <div className="loader"></div>
        </div>
      ) : (
        children
      )}
    </>
  );
};