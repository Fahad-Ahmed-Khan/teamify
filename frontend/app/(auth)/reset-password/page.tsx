"use client";

import React from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter, useSearchParams } from "next/navigation";
import axios, { AxiosError } from "axios";

interface ChangePasswordProps {
  newPassword: string;
  confirmNewPassword: string;
}

const ResetPasswordPage = () => {
  const router = useRouter();
  const params = useSearchParams();
  const token = params.get("token");

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ChangePasswordProps>({
    defaultValues: {
      newPassword: "",
      confirmNewPassword: "",
    },
    mode: "onBlur",
  });

  const newPassword = watch("newPassword");

  const onSubmit = async (data: ChangePasswordProps) => {
    try {
      const response = await axios.put(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/reset-password`,
        { token, newPassword: data.newPassword }
      );

      if (response.status === 200) {
        router.replace('/login')
        toast.success("Password reset successfully");
      }
    } catch (error) {
      const err = error as AxiosError;
      toast.error(
        err.response?.data?.message ||
          "An error occurred while resetting your password"
      );
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-rose-50">
      <div className="fixed left-0 top-0 h-screen w-full bg-gradient-to-r from-rose-500 to-rose-700 clip-hero"></div>

      <div className="z-50 my-16 w-full max-w-lg">
        <h2 className="mb-10 text-center text-4xl font-semibold text-white">
          Talent Bridge
        </h2>

        <div className="rounded-lg bg-white p-8 shadow-lg">
          <div className="text-center">
            <h1 className="text-gray-900 text-3xl font-bold">Reset Password</h1>
            <p className="mt-2 text-gray-600">Enter your new password below</p>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-6 w-full space-y-6"
          >
            <div className="space-y-4">
              <div>
                <Label
                  htmlFor="newPassword"
                  className="mb-2 block text-sm font-medium"
                >
                  New Password
                </Label>
                <Input
                  id="newPassword"
                  type="password"
                  className={`w-full ${
                    errors.newPassword ? "border-red-500" : "border-gray-300"
                  }`}
                  {...register("newPassword", {
                    required: "New password is required",
                    minLength: {
                      value: 8,
                      message: "Password must be at least 8 characters",
                    },
                    // pattern: {
                    //   value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                    //   message: "Password must contain at least one uppercase, one lowercase, one number and one special character"
                    // }
                  })}
                />
                {errors.newPassword && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.newPassword.message}
                  </p>
                )}
              </div>

              <div>
                <Label
                  htmlFor="confirmNewPassword"
                  className="mb-2 block text-sm font-medium"
                >
                  Confirm New Password
                </Label>
                <Input
                  id="confirmNewPassword"
                  type="password"
                  className={`w-full ${
                    errors.confirmNewPassword
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                  {...register("confirmNewPassword", {
                    required: "Please confirm your new password",
                    validate: (value) =>
                      value === newPassword || "Passwords do not match",
                  })}
                />
                {errors.confirmNewPassword && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.confirmNewPassword.message}
                  </p>
                )}
              </div>
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Resetting..." : "Reset Password"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordPage;
