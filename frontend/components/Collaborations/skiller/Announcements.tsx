"use client";

import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import CardSkeleton from "@/components/CardSkeleton/CardSkeleton";
import { Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import { AnnouncementType } from "@/types/collaborations";
import PDFViewer from "@/components/PDFViewer/PDFViewer";
import { useGetAllAnnouncementsQuery } from "@/store/features/skiller/skillerCollaborationApi";

const Announcements = ({ id }: { id: string }) => {
  const { data, isLoading } = useGetAllAnnouncementsQuery(id);

  const [openAttachment, setOpenAttachment] = useState(false);
  const [selectedAttachment, setSelectedAttachment] =
    useState<AnnouncementType>();

  const announcements = data?.data;

  const handleAttachment = (announcement: AnnouncementType) => {
    setOpenAttachment(true);
    setSelectedAttachment(announcement);
  };

  return (
    <div className="w-full py-10 space-y-6">
      {openAttachment && (
        <PDFViewer
          onClose={setOpenAttachment}
          url={selectedAttachment?.file?.url}
        />
      )}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Announcements</h2>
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
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Announcements;
