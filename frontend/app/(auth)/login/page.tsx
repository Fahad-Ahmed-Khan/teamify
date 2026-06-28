"use client";

import React, { useEffect } from "react";
import { Button } from "../../../components/ui/button";
import { useForm, SubmitHandler } from "react-hook-form";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query/react";
import { useLoginUserMutation } from "@/store/features/authFeature/authApi";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import Link from "next/link";

type FormInputs = {
  email: string;
  password: string;
};

const SignupPage = () => {
  const user = useSelector((state: RootState) => state.auth.user);
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormInputs>();
  const [loginUser, { data, isError, isLoading, isSuccess, error }] =
    useLoginUserMutation();

  const onSubmit: SubmitHandler<FormInputs> = (data) => {
    loginUser(data);
  };

  useEffect(() => {
    if (user) {
      if (user.role === "founder") {
        router.push("/founder/dashboard");
      } else if (user.role === "investor") {
        router.push("/investor/dashboard/discover");
      } else if (user.role === "skiller") {
        router.push("/skiller/startups");
      } else if (user.role === "admin") {
        router.push("/admin/dashboard");
      }
    }

    if (isSuccess) {
      toast.success("Login successfully");
      if (data.data.user.role === "founder") {
        router.push("/founder/dashboard");
      } else if (data.data.user.role === "investor") {
        router.push("/investor/dashboard/discover");
      } else if (data.data.user.role === "skiller") {
        router.push("/skiller/startups");
      } else if (data.data.user.role === "admin") {
        router.push("/admin/dashboard");
      }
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
            <h1 className="text-3xl font-bold text-gray-900">Sign in</h1>
            <p className="text-gray-600 mt-2">
              Don&apos;t have an account yet?{" "}
              <a href="/signup" className="text-rose-500 hover:underline">
                Sign up here
              </a>
            </p>
          </div>

          <form
            className="mt-6 space-y-4"
            noValidate
            onSubmit={handleSubmit(onSubmit)}
          >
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
                })}
                type="password"
                placeholder="********"
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
              {errors.password && (
                <p className="text-red-500 pt-1">{errors.password.message}</p>
              )}
            </div>

            <div className="text-right">
              <Link
                href="/forget-password"
                className="text-primary font-normal text-sm hover:underline text-right"
              >
                Forget Password
              </Link>
            </div>

            {/* Submit Button */}
            <div className="mt-6">
              <Button
                disabled={isLoading}
                type="submit"
                className="w-full bg-rose-500 hover:bg-rose-600 text-white font-semibold py-2 rounded-md"
              >
                {isLoading ? "Loading ..." : "Login"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
