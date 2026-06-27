/** @format */

export interface CreateAnnouncementType {
  title: string;
  description: string;
  file?: Express.Multer.File;
  postedBy: string;
  startup: string;
}
