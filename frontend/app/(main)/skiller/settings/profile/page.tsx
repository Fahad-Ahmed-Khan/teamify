"use client";

import { useLoadUserQuery } from "@/store/features/api/apiSlice";
import { Camera, Edit, Save, User, X } from "lucide-react";
import React, { ChangeEvent, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Image from "next/image";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { useUpdateUserProfileMutation } from "@/store/features/user/userApi";
import toast from "react-hot-toast";
import { RoleGuard } from "@/components/RoleGuard/RoleGaurd";
import { ROLES } from "@/constant/role";

interface UserProfileDataTypes {
  fullName: string;
  email: string;
  phoneNo: string;
  profilePicture: {
    publicId: string;
    url: string;
  };
  portfolio: string;
  skills: string[];
  experience: number;
}

const page = () => {
  return (
    <RoleGuard allowedRoles={[ROLES.SKILLER]}>
      <div className="flex-1 h-full border px-12 py-8 shadow-sm overflow-auto">
        <ProfileSetting />
      </div>
    </RoleGuard>
  );
};

const ProfileSetting = () => {
  const { isLoading, data } = useLoadUserQuery();
  const [updateProfileData, { isLoading: isUpdateLoading, isSuccess }] =
    useUpdateUserProfileMutation();
  const [isEditing, setIsEditing] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [skills, setSkills] = useState<string[]>([]);
  const [newSkills, setNewSkills] = useState<string>("");
  const [newImageFile, setNewImageFile] = useState<File>();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UserProfileDataTypes>({
    defaultValues: {
      fullName: data?.data.fullName,
      email: data?.data?.email,
      phoneNo: data?.data?.phoneNo,
      skills: data?.data?.skills,
      experience: data?.data?.experience,
    },
  });

  const profileCompletion = calculateProfileCompletion(data?.data, skills);

  useEffect(() => {
    if (data?.data) {
      reset({
        fullName: data.data.fullName,
        email: data.data.email,
        phoneNo: data.data.phoneNo,
        skills: data.data.skills || [],
        experience: data.data.experience || 0,
      });
      setPreviewImage(data?.data?.profilePicture?.url);
      setSkills(data.data.skills || []);
    }
  }, [data, reset]);

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target?.files[0];
    if (file) {
      setNewImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const addSkill = () => {
    if (newSkills.trim() && !skills.includes(newSkills.trim())) {
      setSkills([...skills, newSkills.trim()]);
      setNewSkills("");
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter((skill) => skill !== skillToRemove));
  };

  const onSubmit = (data: UserProfileDataTypes) => {
    const formData = new FormData();
    formData.append("fullName", data.fullName);
    formData.append("email", data.email);
    formData.append("phoneNo", data.phoneNo);
    formData.append("experience", data.experience.toString());
    formData.append("portfolio", data.portfolio.toString());
    formData.append("skills", JSON.stringify(skills));
    if (newImageFile) {
      formData.append("file", newImageFile);
    }
    setIsEditing(false);
    updateProfileData(formData);
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success("Profile data updated successfully");
    }
  });

  return isLoading ? (
    <div className="h-full flex items-center justify-center">
      <div className="spinner"></div>
    </div>
  ) : (
    <div className="h-full w-full space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Profile Settings</h1>
          <p className="text-muted-foreground">
            Manage your personal information and account settings
          </p>
        </div>

        <div className="flex gap-2">
          {isEditing ? (
            <>
              <Button
                variant="outline"
                onClick={() => {
                  setIsEditing(false);
                  reset();
                  setPreviewImage(null);
                }}
                className="gap-2"
              >
                <X size={16} /> Cancel
              </Button>
              <Button onClick={handleSubmit(onSubmit)} className="gap-2">
                <Save size={16} />{" "}
                {isUpdateLoading ? "Loading..." : "Save Changes"}
              </Button>
            </>
          ) : (
            <Button onClick={() => setIsEditing(true)} className="gap-2">
              <Edit size={16} /> Edit Profile
            </Button>
          )}
        </div>
      </div>

      <Separator />

      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <Label>Profile Completion</Label>
          <span className="text-sm font-medium">{profileCompletion}%</span>
        </div>
        <Progress value={profileCompletion} className="h-2" />
        <p className="text-sm text-muted-foreground">
          {profileCompletion < 50
            ? "Complete your profile to increase your visibility"
            : profileCompletion < 80
            ? "Good start! Add more details to improve your profile"
            : "Great job! Your profile is almost complete"}
        </p>
      </div>

      <Separator />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:grid-cols-1 space-y-6 border-r">
          <div className="relative group">
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-gray-200 mx-auto">
              {previewImage ? (
                <Image
                  src={previewImage}
                  alt="Profile preview"
                  width={160}
                  height={160}
                  className="object-cover w-full h-full"
                />
              ) : (
                <div className="bg-gray-200 w-full h-full flex items-center justify-center text-gray-400">
                  <User size={48} />
                </div>
              )}
            </div>
            <label className="absolute bottom-2 right-2 bg-white p-2 rounded-full shadow-md cursor-pointer">
              <Camera size={20} className="text-rose-600" />
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>
          </div>
        </div>

        <div className="lg:col-span-2">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
            noValidate
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Full Name
                </label>
                {isEditing ? (
                  <input
                    {...register("fullName", {
                      required: "Full name is required",
                    })}
                    className="w-full px-4 py-2 border rounded-md"
                  />
                ) : (
                  <p className="w-full px-4 py-2 border rounded-md">
                    {data?.data?.fullName}
                  </p>
                )}
                {errors.fullName && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.fullName.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                {isEditing ? (
                  <input
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email address",
                      },
                    })}
                    className="w-full px-4 py-2 border rounded-md"
                    type="email"
                  />
                ) : (
                  <p className="w-full px-4 py-2 border rounded-md">
                    {data?.data?.email}
                  </p>
                )}
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Phone Number
                </label>
                {isEditing ? (
                  <input
                    {...register("phoneNo", {
                      required: "Phone number is required",
                      pattern: {
                        value: /^[0-9]{10,15}$/,
                        message: "Invalid phone number",
                      },
                    })}
                    className="w-full px-4 py-2 border rounded-md"
                  />
                ) : (
                  <p className="w-full px-4 py-2 border rounded-md">
                    {data?.data?.phoneNo}
                  </p>
                )}
                {errors.phoneNo && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.phoneNo.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Experience (years)
                </label>
                {isEditing ? (
                  <input
                    {...register("experience", {
                      min: { value: 0, message: "Cannot be negative" },
                      max: { value: 50, message: "Maximum 50 years" },
                    })}
                    className="w-full px-4 py-2 border rounded-md"
                    type="number"
                  />
                ) : (
                  <p className="w-full px-4 py-2 border rounded-md">
                    {data?.data?.experience}
                  </p>
                )}
                {errors.experience && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.experience.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label className="block text-sm font-medium mb-2">Skills</Label>
                {isEditing ? (
                  <div>
                    <div className="space-y-2">
                      <div className="flex flex-wrap gap-2">
                        {skills.map((skill) => (
                          <Badge
                            key={skill}
                            variant="secondary"
                            className="flex items-center gap-1"
                          >
                            {skill}
                            <button
                              type="button"
                              onClick={() => removeSkill(skill)}
                              className="text-muted-foreground hover:text-destructive"
                            >
                              <X size={14} />
                            </button>
                          </Badge>
                        ))}
                      </div>

                      <div className="flex gap-2">
                        <Input
                          value={newSkills}
                          onChange={(e) => setNewSkills(e.target.value)}
                          placeholder="Add a skill"
                          onKeyDown={(e) => e.key === "Enter" && addSkill()}
                        />
                        <Button type="button" onClick={addSkill}>
                          Add
                        </Button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {data?.data?.skills?.length > 0 ? (
                      data?.data?.skills.map((skill) => (
                        <Badge key={skill} variant="secondary">
                          {skill}
                        </Badge>
                      ))
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        No skills added
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Portfolio
                </label>
                {isEditing ? (
                  <input
                    {...register("portfolio", {
                      pattern: {
                        value: /^https?:\/\/.+/,
                        message: "Invalid url",
                      },
                    })}
                    className="w-full px-4 py-2 border rounded-md"
                    placeholder="https://yourstartup.com"
                    type="text"
                  />
                ) : (
                  <p className="w-full px-4 py-2 border rounded-md">
                    {data?.data?.portfolio}
                  </p>
                )}
                {errors.portfolio && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.portfolio.message}
                  </p>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function calculateProfileCompletion(userData: any, skills: string[]): number {
  if (!userData) return 0;

  const fields = [
    userData.fullName,
    userData.email,
    userData.phoneNo,
    userData.profilePicture,
    skills.length > 0,
    userData.experience !== undefined,
  ];

  const completedFields = fields.filter(Boolean).length;
  return Math.round((completedFields / fields.length) * 100);
}

export default page;
