"use client";

import React, { useEffect } from "react";
import { Button } from "../../../components/ui/button";
import { useForm, SubmitHandler } from "react-hook-form";
import { useUserSignupMutation } from "@/store/features/authFeature/authApi";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query/react";

type FormInputs = {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phoneNo: string;
  role: string;
};

const SignupPage = () => {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormInputs>();
  const [userSignUp, { isError, isLoading, isSuccess, error }] =
    useUserSignupMutation();

  const onSubmit: SubmitHandler<FormInputs> = (data) => {
    userSignUp(data);
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success("Signup successfully");
      router.push("/login");
    }
    if (isError) {
      if (error && "data" in error) {
        const errorMessage = (error as FetchBaseQueryError).data as {
          message?: string;
        };
        toast.error(errorMessage.message || "An unknown error occurred");
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    }
  });

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-rose-50">
      <div className="fixed top-0 left-0 w-full h-screen bg-gradient-to-r from-rose-500 to-rose-700 clip-hero"></div>

      <div className="w-full max-w-lg z-50 my-16">
        <h2 className="text-4xl font-semibold text-white text-center mb-10">
          Talent Bridge
        </h2>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900">
              Create Your Account
            </h1>
            <p className="text-gray-600 mt-2">
              Already have an account?{" "}
              <a href="/login" className="text-rose-500 hover:underline">
                Sign in here
              </a>
            </p>
          </div>

          <form
            className="mt-6 space-y-4"
            noValidate
            onSubmit={handleSubmit(onSubmit)}
          >
            {/* Full Name */}
            <div>
              <label className="block text-gray-700 font-medium pb-2">
                Full Name
              </label>
              <input
                {...register("fullName", {
                  required: "Full name is required",
                  minLength: {
                    value: 3,
                    message: "Full name must be at least 3 characters",
                  },
                  maxLength: {
                    value: 30,
                    message: "Full name cannot exceed 30 characters",
                  },
                })}
                type="text"
                placeholder="~Ahmed Khan"
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
              {errors.fullName && (
                <p className="text-red-500 pt-1">{errors.fullName.message}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-700 font-medium pb-2">
                Email
              </label>
              <input
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/i,
                    message: "Enter a valid email address",
                  },
                })}
                type="email"
                placeholder="example@email.com"
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
              {errors.email && (
                <p className="text-red-500 pt-1">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-gray-700 font-medium pb-2">
                Password
              </label>
              <input
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters long",
                  },
                })}
                type="password"
                placeholder="********"
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
              {errors.password && (
                <p className="text-red-500 pt-1">{errors.password.message}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-gray-700 font-medium pb-2">
                Confirm Password
              </label>
              <input
                {...register("confirmPassword", {
                  required: "Please confirm your password",
                  validate: (value) =>
                    value === watch("password") || "Passwords do not match",
                })}
                type="password"
                placeholder="********"
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
              {errors.confirmPassword && (
                <p className="text-red-500 pt-1">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-gray-700 font-medium pb-2">
                Phone No
              </label>
              <input
                {...register("phoneNo", {
                  required: "Phone number is required",
                  pattern: {
                    value: /^\+?[0-9]{10,15}$/,
                    message: "Enter a valid phone number",
                  },
                })}
                type="text"
                placeholder="+92 344 3945602"
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
              {errors.phoneNo && (
                <p className="text-red-500 pt-1">{errors.phoneNo.message}</p>
              )}
            </div>

            <div>
              <label className="block text-gray-700 font-medium pb-2">
                Select Role
              </label>
              <select
                {...register("role")}
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"
              >
                {["founder", "skiller", "investor", "admin"].map((role, index) => (
                  <option
                    className="w-full px-4 py-2 rounded-md"
                    key={index}
                    value={role}
                  >
                    {role}
                  </option>
                ))}
              </select>
            </div>

            {/* Submit Button */}
            <div className="mt-6">
              <Button
                disabled={isLoading}
                type="submit"
                className="w-full bg-rose-500 hover:bg-rose-600 text-white font-semibold py-2 rounded-md"
              >
                {isLoading ? "Loading ..." : "Sign Up"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
