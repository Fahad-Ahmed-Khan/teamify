"use client";

import React, { useEffect } from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MultiSelect } from "@/components/ui/multi-select";
import { industries } from "@/data/industries";
import { skills } from "@/data/skills";
import { stages } from "@/data/stages";
import { IdeaType } from "@/types/ideaTypes";
import { Controller, useForm } from "react-hook-form";
import { useCreateStartupIdeaMutation } from "@/store/features/startup/startupApi";
import toast from "react-hot-toast";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query/react";
import { RoleGuard } from "@/components/RoleGuard/RoleGaurd";
import { ROLES } from "@/constant/role";

const validationMessages = {
  title: "Please provide your startup name",
  tagline: "A short tagline is required",
  industry: "Please select an industry",
  requiredSkills: "Select at least one required skill",
  market: "Describe your target market",
  stage: "Please select development stage",
  funding: "Funding amount must be at least $1",
  equity: "Equity must be between 0-100%",
  website: "Please provide a valid URL",
  timeline: "Estimated timeline is required",
  description: "Detailed description is required",
  advantage: "Explain your competitive advantage",
  terms: "Collaboration terms are required",
};

const StartupIdeaPosting = () => {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<IdeaType>({
    mode: "onBlur",
    defaultValues: {
      funding: 0,
      equity: 0,
      title: "",
    },
  });

  const [createStartupIdea, { isLoading, isError, isSuccess, error }] =
    useCreateStartupIdeaMutation();

  const onSubmit = async (data: IdeaType) => {
    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("tagline", data.tagline);
    formData.append("description", data.description);
    formData.append("industry", data.industry);
    formData.append("stage", data.stage);
    formData.append("targetMarket", data.market);
    formData.append("competitiveAdvantage", data.advantage);
    formData.append("fundingRequired", data.funding.toString());
    formData.append("equityOffered", data.equity.toString());
    formData.append("website", data.website);
    formData.append("timeline", data.timeline);
    formData.append("collaborationTerms", data.terms);
    formData.append("requiredSkills", JSON.stringify(data.requiredSkills));
    if (data.pitchDeck) {
      formData.append("file", data.pitchDeck[0]);
    } else {
      toast.error("Pitch deck file is required");
      return;
    }

    await createStartupIdea(formData);
  };

  useEffect(() => {
    if (isSuccess) {
      reset();
      toast.success("Startup idea post successfully");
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
  }, [error, isError, isSuccess, reset]);

  return (
    <RoleGuard allowedRoles={[ROLES.FOUNDER]}>
      <div className="flex-1 flex-col h-screen p-6">
        <div className="bg-primary-foreground px-6 py-8 rounded-lg">
          <h1 className="text-lg font-semibold mb-2">Add New Startup Idea</h1>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/founder/dashboard">
                  Dashboard
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="/startups">Startups</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>idea</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        <div className="mt-4">
          <form
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
          >
            {/* Left Column - Core Information */}
            <div className="bg-white p-6 rounded-lg shadow-sm border space-y-6">
              <div className="w-full">
                <label className="block text-gray-700 font-medium pb-2">
                  Startup Name *
                </label>
                <input
                  {...register("title", { required: validationMessages.title })}
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"
                  placeholder="Your startup name"
                />
                {errors.title && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.title.message}
                  </p>
                )}
              </div>

              <div className="w-full">
                <label className="block text-gray-700 font-medium pb-2">
                  Tagline *
                </label>
                <input
                  {...register("tagline", {
                    required: validationMessages.tagline,
                  })}
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"
                  placeholder="Briefly describe your startup in one line"
                />
                {errors.tagline && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.tagline.message}
                  </p>
                )}
              </div>

              <div className="w-full">
                <label className="block text-gray-700 font-medium pb-2">
                  Industry *
                </label>
                <Controller
                  name="industry"
                  control={control}
                  rules={{ required: validationMessages.industry }}
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger className="w-full focus:ring-2 focus:ring-rose-500">
                        <SelectValue placeholder="Select industry" />
                      </SelectTrigger>
                      <SelectContent>
                        {industries.map((industry) => (
                          <SelectItem
                            key={industry.value}
                            value={industry.value}
                          >
                            {industry.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
                {errors.industry && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.industry.message}
                  </p>
                )}
              </div>

              <div className="w-full">
                <label className="block text-gray-700 font-medium pb-2">
                  Required Skills *
                </label>
                <Controller
                  name="requiredSkills"
                  control={control}
                  rules={{ required: validationMessages.requiredSkills }}
                  render={({ field }) => (
                    <MultiSelect
                      options={skills}
                      placeholder="Select required skills"
                      className="focus:ring-2 focus:ring-rose-500"
                      variant="inverted"
                      value={field.value || []}
                      onValueChange={field.onChange}
                    />
                  )}
                />
                {errors.requiredSkills && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.requiredSkills.message}
                  </p>
                )}
              </div>

              <div className="w-full">
                <label className="block text-gray-700 font-medium pb-2">
                  Target Market *
                </label>
                <input
                  {...register("market", {
                    required: validationMessages.market,
                  })}
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"
                  placeholder="Describe your ideal customers"
                />
                {errors.market && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.market.message}
                  </p>
                )}
              </div>
            </div>

            {/* Right Column - Additional Details */}
            <div className="bg-white p-6 rounded-lg shadow-sm border space-y-6">
              <div className="w-full">
                <label className="block text-gray-700 font-medium pb-2">
                  Development Stage *
                </label>
                <Controller
                  name="stage"
                  control={control}
                  rules={{ required: validationMessages.stage }}
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger className="w-full focus:ring-2 focus:ring-rose-500">
                        <SelectValue placeholder="Select stage" />
                      </SelectTrigger>
                      <SelectContent>
                        {stages.map((stage) => (
                          <SelectItem key={stage.value} value={stage.value}>
                            {stage.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
                {errors.stage && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.stage.message}
                  </p>
                )}
              </div>

              <div className="w-full grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-medium pb-2">
                    Funding Needed ($)
                  </label>
                  <input
                    {...register("funding", {
                      min: { value: 1, message: validationMessages.funding },
                    })}
                    type="number"
                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"
                    placeholder="Amount"
                    min="1"
                  />
                  {errors.funding && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.funding.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-gray-700 font-medium pb-2">
                    Equity Offered (%)
                  </label>
                  <input
                    {...register("equity", {
                      min: { value: 0, message: validationMessages.equity },
                      max: { value: 100, message: validationMessages.equity },
                    })}
                    type="number"
                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"
                    placeholder="Percentage"
                    min="0"
                    max="100"
                  />
                  {errors.equity && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.equity.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="w-full">
                <label className="block text-gray-700 font-medium pb-2">
                  Website/Prototype URL
                </label>
                <input
                  {...register("website", {
                    pattern: {
                      value: /^https?:\/\/.+/,
                      message: validationMessages.website,
                    },
                  })}
                  type="url"
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"
                  placeholder="https://yourstartup.com"
                />
                {errors.website && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.website.message}
                  </p>
                )}
              </div>

              <div className="w-full">
                <label className="block text-gray-700 font-medium pb-2">
                  Project Timeline *
                </label>
                <input
                  {...register("timeline", {
                    required: validationMessages.timeline,
                  })}
                  type="text"
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"
                  placeholder="e.g., 3 months to MVP"
                />
                {errors.timeline && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.timeline.message}
                  </p>
                )}
              </div>

              <div className="w-full">
                <label className="block text-gray-700 font-medium pb-2">
                  Upload Pitch Deck (Optional)
                </label>
                <input
                  {...register("pitchDeck")}
                  type="file"
                  accept=".pdf,.ppt,.pptx"
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"
                />
              </div>
            </div>

            {/* Full Width Sections */}
            <div className="md:col-span-2 bg-white p-6 rounded-lg shadow-sm border space-y-6">
              <div className="w-full">
                <label className="block text-gray-700 font-medium pb-2">
                  Detailed Description *
                </label>
                <textarea
                  {...register("description", {
                    required: validationMessages.description,
                  })}
                  rows={5}
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"
                  placeholder="Describe your startup idea in detail..."
                />
                {errors.description && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.description.message}
                  </p>
                )}
              </div>

              <div className="w-full">
                <label className="block text-gray-700 font-medium pb-2">
                  Competitive Advantage *
                </label>
                <textarea
                  {...register("advantage", {
                    required: validationMessages.advantage,
                  })}
                  rows={3}
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"
                  placeholder="What makes your startup unique?"
                />
                {errors.advantage && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.advantage.message}
                  </p>
                )}
              </div>

              <div className="w-full">
                <label className="block text-gray-700 font-medium pb-2">
                  Collaboration Terms *
                </label>
                <textarea
                  {...register("terms", { required: validationMessages.terms })}
                  rows={3}
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"
                  placeholder="Describe partnership terms (equity, revenue share, etc.)"
                />
                {errors.terms && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.terms.message}
                  </p>
                )}
              </div>
            </div>

            <div className="md:col-span-2 flex justify-end mb-10">
              <button
                disabled={isLoading}
                type="submit"
                className="px-6 py-2 bg-rose-600 text-white rounded-md hover:bg-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2"
              >
                {isLoading ? "Loading..." : "Submit Startup Idea"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </RoleGuard>
  );
};

export default StartupIdeaPosting;
