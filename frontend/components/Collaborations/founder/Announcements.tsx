"use client";

import {
  useCreateAnnouncementMutation,
  useDeleteAnnouncementMutation,
  useGetAllAnnouncementsQuery,
} from "@/store/features/founder/founderCollaborationApi";
import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import CardSkeleton from "@/components/CardSkeleton/CardSkeleton";
import { Download, Plus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query/react";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { AnnouncementType } from "@/types/collaborations";
import PDFViewer from "@/components/PDFViewer/PDFViewer";

const Announcements = ({ id }: { id: string }) => {
  const { data, isLoading, refetch } = useGetAllAnnouncementsQuery(id);
  const [
    deleteAnnouncement,
    { isLoading: isDeleteLoading, isSuccess, isError, error },
  ] = useDeleteAnnouncementMutation();
  const [open, setOpen] = useState(false);
  const user = useSelector((state: RootState) => state.auth.user);
  const [openDeleteAlert, setDeleteAlert] = useState(false);
  const [selectedAnnouncementId, setSelectedAnnouncementId] =
    useState<string>();

  const [openAttachment, setOpenAttachment] = useState(false);
  const [selectedAttachment, setSelectedAttachment] =
    useState<AnnouncementType>();

  const announcements = data?.data;

  const handleAttachment = (announcement: AnnouncementType) => {
    setOpenAttachment(true);
    setSelectedAttachment(announcement);
  };

  const handleConfirmDeleteAnnouncement = (id: string) => {
    setDeleteAlert(true);
    setSelectedAnnouncementId(id);
  };
  const handleDeleteAnnouncement = () => {
    deleteAnnouncement(selectedAnnouncementId);
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success("Announcement is deleted successfully");
      setDeleteAlert(false);
      refetch();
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
  }, [error, isError, isSuccess, refetch]);

  return (
    <div className="w-full py-10 space-y-6">
      {openAttachment && (
        <PDFViewer
          onClose={setOpenAttachment}
          url={selectedAttachment?.file?.url}
        />
      )}

      {user && (
        <NewAnnouncement
          open={open}
          setOpen={setOpen}
          startupId={id}
          postedBy={user?._id}
        />
      )}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Announcements</h2>
        <Button onClick={() => setOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add New Announcement
        </Button>
      </div>

      {isLoading ? (
        <CardSkeleton />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-4">
          {announcements?.map((announcement) => (
            <Card
              key={announcement._id}
              className="shadow-md hover:shadow-lg transition-shadow duration-200"
            >
              <CardHeader>
                <CardTitle className="text-xl">{announcement.title}</CardTitle>
                <CardDescription className="text-justify text-sm text-muted-foreground mt-2">
                  {announcement.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {announcement.file?.url && (
                  <a
                    href={announcement.file.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    <Button
                      onClick={() => handleAttachment(announcement)}
                      variant="outline"
                      className="w-full flex gap-2"
                    >
                      <Download size={16} />
                      View Attachment
                    </Button>
                  </a>
                )}
              </CardContent>
              <CardFooter className="flex flex-col w-full">
                <div className="flex items-center justify-items-start">
                  <span className="flex text-xs text-muted-foreground">
                    Posted Date:{" "}
                    {new Date(announcement.timestamp).toLocaleDateString(
                      "en-US",
                      {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: true,
                      }
                    )}
                  </span>
                </div>
                <div className="flex items-center justify-end gap-4 mt-4">
                  {/* <Button className="cursor-pointer" variant={"outline"}>
                    Edit
                  </Button> */}
                  <Button
                    onClick={() =>
                      handleConfirmDeleteAnnouncement(announcement._id)
                    }
                    className="cursor-pointer"
                    variant={"outline"}
                  >
                    Delete
                  </Button>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      <AlertDialog open={openDeleteAlert}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this announcement?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently remove the announcement titled Team members
              will no longer be able to view this update.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setDeleteAlert(false)}>
              Keep Announcement
            </AlertDialogCancel>
            <AlertDialogAction onClick={() => handleDeleteAnnouncement()}>
              {isDeleteLoading ? "Deleting..." : "Delete Permanently"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

interface NewAnnouncementProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  startupId: string;
  postedBy: string;
}

interface FormInput {
  title: string;
  description: string;
  file: File;
}

const NewAnnouncement = ({
  open,
  setOpen,
  startupId,
  postedBy,
}: NewAnnouncementProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormInput>({
    defaultValues: {
      title: "",
      description: "",
    },
  });
  const [createAnnouncement, { isLoading, isSuccess, isError, error }] =
    useCreateAnnouncementMutation();

  const onSubmit = async (data: FormInput) => {
    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("description", data.description);
    formData.append("startup", startupId);
    formData.append("postedBy", postedBy);
    if (data.file) {
      formData.append("file", data.file);
    }
    createAnnouncement(formData);
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success("Announcement created successfully");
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
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            New Announcement
          </DialogTitle>
          <DialogDescription>
            Share important updates with your team members
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <CardContent>
            <div className="flex flex-col mb-4 space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                placeholder="Announcement title"
                {...register("title", { required: "Title is required" })}
              />
              {errors.title && (
                <p className="text-sm text-destructive">
                  {errors.title.message}
                </p>
              )}
            </div>

            <div className="flex flex-col mb-4 space-y-2">
              <Label htmlFor="description">Description</Label>
              <Input
                placeholder="Detailed announcement content"
                {...register("description", {
                  required: "Description is required",
                })}
              />
              {errors.description && (
                <p className="text-sm text-destructive">
                  {errors.description.message}
                </p>
              )}
            </div>

            <div className="flex flex-col mb-6 space-y-2">
              <Label htmlFor="file">Attachment (Optional)</Label>
              <Input
                id="file"
                type="file"
                className="cursor-pointer"
                {...register("file")}
              />
              <p className="text-sm text-muted-foreground">
                Supports images, PDFs, and documents (max 5MB)
              </p>
            </div>
          </CardContent>
          <CardFooter className="w-full">
            <Button type="submit" className="w-full">
              {isLoading ? "Creating..." : "Create Announcement"}
            </Button>
          </CardFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default Announcements;
