"use client";

import React, { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { ContractType } from "@/types/contract";
import { useGetAllMyStartupsQuery } from "@/store/features/startup/startupApi";
import { useGetAllTeamMembersQuery } from "@/store/features/founder/founderCollaborationApi";
import { useCreateContractMutation } from "@/store/features/contractApi";
import toast from "react-hot-toast";
import { RoleGuard } from "@/components/RoleGuard/RoleGaurd";
import { ROLES } from "@/constant/role";

interface ContractCreation {
  templateType: ContractType;
  startupId: string;
  skillerId: string;
  terms: {
    equityPercent: number;
    vestingMonths: number;
    ipClause: boolean;
    additionalNotes: string;
  };
}

const templateType = [
  { value: "equity", label: "Equity" },
  { value: "revenue", label: "Revenue" },
  { value: "ip", label: "IP" },
];

const ContractCreation = () => {
  const { data: startupData } = useGetAllMyStartupsQuery({
    industry: "",
    searchTerm: "",
    stage: "",
  });
  const {
    register,
    handleSubmit,
    control,
    watch,
    reset,
    formState: { errors },
  } = useForm<ContractCreation>({
    mode: "onBlur",
    defaultValues: {
      terms: {
        equityPercent: 5,
        vestingMonths: 12,
        ipClause: true,
        additionalNotes: "",
      },
    },
  });

  const selectedStartupId = watch("startupId");
  const { data: teamMembers, isLoading: isLoadingMembers } =
    useGetAllTeamMembersQuery(selectedStartupId);
  const [createContract, { isLoading, isSuccess }] =
    useCreateContractMutation();

  const onSubmit = (data: ContractCreation) => {
    createContract(data);
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success("Contract are created successfully");
    }
  });

  return (
    <RoleGuard allowedRoles={[ROLES.FOUNDER]}>
      <div className="flex-1 flex-col h-screen p-6">
        <div className="bg-primary-foreground px-6 py-8 rounded-lg">
          <h1 className="text-lg font-semibold mb-2">
            Add New Contract for startup
          </h1>
        </div>

        <div className="mt-4">
          <form
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            noValidate
            onSubmit={handleSubmit(onSubmit)}
          >
            {/* Template Type */}
            <div className="w-full">
              <label className="block text-gray-700 font-medium pb-2">
                Select Template
              </label>
              <Controller
                name="templateType"
                control={control}
                rules={{ required: "Template is required" }}
                render={({ field }) => (
                  <>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger className="w-full focus:ring-2 focus:ring-rose-500">
                        <SelectValue placeholder="Select template type" />
                      </SelectTrigger>
                      <SelectContent>
                        {templateType.map((t) => (
                          <SelectItem key={t.value} value={t.value}>
                            {t.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.templateType && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.templateType.message}
                      </p>
                    )}
                  </>
                )}
              />
            </div>

            {/* Startup Selection */}
            <div className="w-full">
              <label className="block text-gray-700 font-medium pb-2">
                Select Startup
              </label>
              <Controller
                name="startupId"
                control={control}
                rules={{ required: "Startup is required" }}
                render={({ field }) => (
                  <>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger className="w-full focus:ring-2 focus:ring-rose-500">
                        <SelectValue placeholder="Select startup" />
                      </SelectTrigger>
                      <SelectContent>
                        {startupData?.data.map((startup) => (
                          <SelectItem key={startup.id} value={startup.id}>
                            {startup.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.startupId && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.startupId.message}
                      </p>
                    )}
                  </>
                )}
              />
            </div>

            {/* Skiller Selection */}
            <div className="w-full">
              <label className="block text-gray-700 font-medium pb-2">
                Select Skiller
              </label>
              <Controller
                name="skillerId"
                control={control}
                rules={{ required: "Skiller is required" }}
                render={({ field }) => (
                  <>
                    <Select
                      onValueChange={field.onChange}
                      value={field.value}
                      disabled={!selectedStartupId || isLoadingMembers}
                    >
                      <SelectTrigger className="w-full focus:ring-2 focus:ring-rose-500">
                        <SelectValue
                          placeholder={
                            !selectedStartupId
                              ? "Select startup first"
                              : isLoadingMembers
                              ? "Loading..."
                              : "Select skiller"
                          }
                        />
                      </SelectTrigger>
                      <SelectContent>
                        {teamMembers?.data.teamMembers.map((member) => (
                          <SelectItem
                            key={member.user._id}
                            value={member.user._id}
                          >
                            {member.user.fullName}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.skillerId && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.skillerId.message}
                      </p>
                    )}
                  </>
                )}
              />
            </div>

            {/* Equity Percentage */}
            <div className="w-full">
              <label className="block text-gray-700 font-medium pb-2">
                Equity Percentage
              </label>
              <input
                {...register("terms.equityPercent", {
                  required: "Equity percentage is required",
                  min: {
                    value: 0.1,
                    message: "Must be at least 0.1%",
                  },
                  max: {
                    value: 100,
                    message: "Cannot exceed 100%",
                  },
                  valueAsNumber: true,
                })}
                type="number"
                step="0.1"
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"
                placeholder="5"
                min="0.1"
                max="100"
              />
              {errors.terms?.equityPercent && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.terms?.equityPercent.message}
                </p>
              )}
            </div>

            {/* Vesting Months */}
            <div className="w-full">
              <label className="block text-gray-700 font-medium pb-2">
                Vesting Period (months)
              </label>
              <input
                {...register("terms.vestingMonths", {
                  required: "Vesting period is required",
                  min: {
                    value: 1,
                    message: "Must be at least 1 month",
                  },
                  max: {
                    value: 60,
                    message: "Cannot exceed 60 months",
                  },
                  valueAsNumber: true,
                })}
                type="number"
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"
                placeholder="12"
                min="1"
                max="60"
              />
              {errors.terms?.vestingMonths && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.terms?.vestingMonths.message}
                </p>
              )}
            </div>

            {/* IP Clause */}
            <div className="w-full flex items-center space-x-2 pt-6">
              <Controller
                name="terms.ipClause"
                control={control}
                render={({ field }) => (
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                )}
              />
              <label className="text-gray-700 font-medium">
                IP Assignment Clause
              </label>
            </div>

            {/* Additional Notes */}
            <div className="md:col-span-2 lg:col-span-3">
              <label className="block text-gray-700 font-medium pb-2">
                Additional Notes
              </label>
              <Textarea
                {...register("terms.additionalNotes", {
                  maxLength: {
                    value: 500,
                    message: "Cannot exceed 500 characters",
                  },
                })}
                className="w-full focus:ring-2 focus:ring-rose-500"
                placeholder="Vesting cliff after 6 months, special conditions, etc."
                rows={3}
              />
              {errors.terms?.additionalNotes && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.terms?.additionalNotes.message}
                </p>
              )}
            </div>

            {/* Form Actions */}
            <div className="md:col-span-2 lg:col-span-3 flex justify-end space-x-4 pt-4">
              <Button type="button" variant="outline" onClick={() => reset()}>
                Reset
              </Button>
              <Button type="submit" disabled={isLoading}>
                Create Contract
              </Button>
            </div>
          </form>
        </div>
      </div>
    </RoleGuard>
  );
};

export default ContractCreation;
