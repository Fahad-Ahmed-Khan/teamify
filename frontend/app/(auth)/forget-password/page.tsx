"use client";

import { Button } from "@/components/ui/button";
import React from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";

type FormInputs = {
  email: string;
};

const ForgetPasswordPage = () => {
  const [isLoading, setIsLoading] = React.useState(false);
  const [isSubmitted, setIsSubmitted] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormInputs>();

  const onSubmit: SubmitHandler<FormInputs> = async (data) => {
    setIsLoading(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/forget-password`,
        { email: data.email }
      );
      if (response.status === 200) {
        toast.success(
          "Password reset link sent on your provided email address"
        );
      }

      setIsSubmitted(true);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-rose-50">
      <div className="fixed top-0 left-0 w-full h-screen bg-gradient-to-r from-rose-500 to-rose-700 clip-hero"></div>
      <div className="w-full max-w-lg z-50 my-16">
        <h2 className="text-4xl font-semibold text-white text-center mb-10">
          Talent Bridge
        </h2>
        <div className="bg-white rounded-lg shadow-lg p-8">
          {isSubmitted ? (
            <div className="text-center space-y-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                <svg
                  className="h-6 w-6 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h1 className="text-2xl font-bold text-gray-900">
                Password Reset Email Sent
              </h1>
              <p className="text-gray-600">
                We&apos;ve sent instructions to reset your password to your email
                address. Please check your inbox and follow the instructions.
              </p>
              <Button
                asChild
                className="mt-4 w-full bg-rose-500 hover:bg-rose-600 text-white font-semibold py-2 rounded-md"
              >
                <Link href="/login">Return to Login</Link>
              </Button>
            </div>
          ) : (
            <>
              <div className="text-center">
                <h1 className="text-3xl font-bold text-gray-900">
                  Forgot Password
                </h1>
                <p className="text-gray-600 mt-2">
                  Enter your email to receive a password reset link
                </p>
              </div>

              <form
                className="mt-6 space-y-4"
                noValidate
                onSubmit={handleSubmit(onSubmit)}
              >
                <div>
                  <label
                    htmlFor="email"
                    className="block text-gray-700 font-medium pb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value:
                          /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/i,
                        message: "Enter a valid email address",
                      },
                    })}
                    type="email"
                    placeholder="example@email.com"
                    className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500 ${
                      errors.email ? "border-red-500" : "border-gray-300"
                    }`}
                    disabled={isLoading}
                  />
                  {errors.email && (
                    <p className="text-red-500 pt-1 text-sm">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div className="mt-6">
                  <Button
                    disabled={isLoading}
                    type="submit"
                    className="w-full bg-rose-500 hover:bg-rose-600 text-white font-semibold py-2 rounded-md"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      "Send Reset Link"
                    )}
                  </Button>
                </div>
              </form>

              <div className="mt-4 text-center text-sm text-gray-600">
                Remember your password?{" "}
                <Link
                  href="/login"
                  className="text-rose-500 hover:underline font-medium"
                >
                  Sign in
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgetPasswordPage;
