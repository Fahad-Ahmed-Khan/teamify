"use client";

import { RoleGuard } from "@/components/RoleGuard/RoleGaurd";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ROLES } from "@/constant/role";
import { useSubmitSkillerVerificationDocsMutation } from "@/store/features/skiller/skillerVerificationApi";
import { RootState } from "@/store/store";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query/react";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import {
  MdCloudUpload,
  MdCheckCircle,
  MdDescription,
  MdError,
  MdVerifiedUser,
} from "react-icons/md";
import { useSelector } from "react-redux";

type FormDataInput = {
  document: FileList | null;
};

const page = () => {
  return (
    <RoleGuard allowedRoles={[ROLES.SKILLER]}>
      <div className='"flex-1 h-full border px-12 py-8 shadow-sm overflow-auto"'>
        <SkillerVerification />
      </div>
    </RoleGuard>
  );
};

const SkillerVerification = () => {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<FormDataInput>();
  const [submitSkillerDocs, { isLoading, isSuccess, isError, error }] =
    useSubmitSkillerVerificationDocsMutation();
  const user = useSelector((state: RootState) => state.auth.user);

  const onSubmit = async (data: FormDataInput) => {
    const formData = new FormData();
    if (data.document) {
      formData.append("file", data.document[0]);
    }
    submitSkillerDocs(formData);
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success(
        "Your documents is submitted successfully for verification"
      );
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

  const documentFile = watch("document")?.[0];

  const requiredDocuments = [
    "Company Registration Certificate",
    "Founder Identification (ID/Passport)",
    "Proof of Address",
    "Tax Identification Number",
  ];

  if (user?.isVerified) {
    return (
      <div className="flex-1 flex-col p-6 space-y-6">
        <div className="bg-primary-foreground px-6 py-8 rounded-lg text-center">
          <MdVerifiedUser className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h1 className="text-2xl font-semibold mb-2">
            Your account is already verified!
          </h1>
          <p className="text-gray-600 mb-6">
            Thank you for completing the verification process. You have full
            access to all platform features.
          </p>
        </div>
      </div>
    );
  }

  if (isSuccess) {
    return (
      <div className="flex-1 flex-col p-6 space-y-6">
        <div className="bg-primary-foreground px-6 py-8 rounded-lg text-center">
          <MdCheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h1 className="text-2xl font-semibold mb-2">
            Document Submitted Successfully!
          </h1>
          <p className="text-gray-600 mb-6">
            Your document has been received for verification. We&apos;ll notify
            you once processed.
          </p>
          <button
            onClick={() => reset()}
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
          >
            Upload Another Document
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Build Trust with Verification</h1>
          <p className="text-muted-foreground">
            Verified skillers are more likely to be selected—get noticed with a
            trusted profile. Please upload one of the required documents for
            verification
          </p>
        </div>
      </div>
      <div>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-8">
            <h2 className="text-lg font-medium mb-4">Accepted Documents</h2>
            <ul className="grid grid-cols-1 gap-2 mb-6">
              {requiredDocuments.map((doc, index) => (
                <li key={index} className="flex items-center">
                  <MdDescription className="text-blue-500 mr-2" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-6">
            <Label className="block text-sm font-medium mb-2">
              Select Document
            </Label>
            <Label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition relative">
              <Input
                type="file"
                className="hidden"
                accept=".pdf,.jpg,.jpeg,.png"
                {...register("document", {
                  required: "Please select a document",
                })}
              />
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <MdCloudUpload className="w-10 h-10 text-gray-400 mb-2" />
                <p className="text-sm text-gray-500 text-center">
                  <span className="font-semibold">Click to upload</span>
                  <br />
                  PDF, JPG, PNG (MAX. 10MB)
                </p>
              </div>
            </Label>

            {errors.document && (
              <p className="mt-2 text-sm text-red-600 flex items-center">
                <MdError className="mr-1" /> {errors.document.message}
              </p>
            )}

            {documentFile && (
              <div className="mt-4 p-3 bg-gray-50 rounded-md flex items-center justify-between">
                <div className="flex items-center">
                  <MdDescription className="text-gray-500 mr-2" />
                  <div>
                    <p className="text-sm font-medium">{documentFile.name}</p>
                    <p className="text-xs text-gray-500">
                      {(documentFile.size / (1024 * 1024)).toFixed(2)} MB •{" "}
                      {documentFile.type}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => reset({ document: null })}
                  className="text-red-500 hover:text-red-700 text-sm"
                >
                  Remove
                </button>
              </div>
            )}
          </div>

          <div className="flex justify-end">
            <Button type="submit" disabled={isLoading || !documentFile}>
              {isLoading ? "Verifying..." : "Submit Document"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default page;
