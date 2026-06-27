export interface ChatType {
  _id: string;
  senderRole: string;
  senderId: {
    _id: string;
    fullName: string;
    role: string;
    profilePicture: {
      publicId: string;
      url: string;
    };
  };
  fileUrl: {
    url: string;
    key: string;
  };
  fileName: string;
  fileSize: number;
  startupId: string;
  content: string;
  messageType: string;
  timestamp: Date;
}
