export interface AnnouncementType {
  _id: string;
  title: string;
  description: string;
  file: {
    url: string;
    key: string;
  };
  postedBy: string;
  startup: string;
  timestamp: string;
}
