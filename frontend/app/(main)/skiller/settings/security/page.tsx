"use client";

import { RoleGuard } from "@/components/RoleGuard/RoleGaurd";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ROLES } from "@/constant/role";
import { useUpdateUserPasswordMutation } from "@/store/features/authFeature/authApi";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query/react";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

const page = () => {
  return (
    <RoleGuard allowedRoles={[ROLES.SKILLER]}>
      <div className="flex-1 h-full border px-12 py-8 shadow-sm overflow-auto">
        <ChangePassword />
      </div>
    </RoleGuard>
  );
};

interface ChangePasswordProps {
  currentPassword: string;
  newPassword: string;
  confirmNewPassword: string;
}

const ChangePassword = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ChangePasswordProps>({
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    },
  });
  const [updatePassword, { isLoading, isSuccess, isError, error }] =
    useUpdateUserPasswordMutation();

  const onSubmit = (data: ChangePasswordProps) => {
    updatePassword(data);
    //reset();
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success("Password is updated successfully");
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

  const newPassword = watch("newPassword");

  return (
    <div className="h-full w-full space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Password Settings</h1>
          <p className="text-muted-foreground">
            Manage your personal information and account settings
          </p>
        </div>
      </div>

      <div className="w-full h-full flex items-center justify-center">
        <div className="w-full max-w-2xl border   rounded-lg p-6">
          <div className="w-full">
            <h2 className="text-lg font-semibold mb-6">Change Password</h2>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 w-full">
            <div className="space-y-4 w-full">
              <div>
                <Label
                  htmlFor="currentPassword"
                  className="block text-sm font-medium mb-2"
                >
                  Current Password
                </Label>
                <Input
                  id="currentPassword"
                  type="password"
                  className={`w-full px-3 py-2 border rounded-md ${
                    errors.currentPassword
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                  {...register("currentPassword", {
                    required: "Current password is required",
                  })}
                />
                {errors.currentPassword && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.currentPassword.message}
                  </p>
                )}
              </div>

              <div>
                <Label
                  htmlFor="newPassword"
                  className="block text-sm font-medium mb-2"
                >
                  New Password
                </Label>
                <Input
                  id="newPassword"
                  type="password"
                  className={`w-full px-3 py-2 border rounded-md ${
                    errors.newPassword ? "border-red-500" : "border-gray-300"
                  }`}
                  {...register("newPassword", {
                    required: "New password is required",
                    minLength: {
                      value: 8,
                      message: "Password must be at least 8 characters",
                    },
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
                  className="block text-sm font-medium mb-2"
                >
                  Confirm New Password
                </Label>
                <Input
                  id="confirmNewPassword"
                  type="password"
                  className={`w-full px-3 py-2 border rounded-md ${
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

            <Button type="submit" className="w-full">
              {isLoading ? "Saving..." : "Save Changes"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default page;
