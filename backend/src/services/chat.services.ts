/** @format */

import config from '../config/config';
import Chat from '../models/Chat';
import { uploadFile } from '../utils/cloudinaryFileHandler';

export const uploadChatFile = async (
  userId: string,
  userRole: string,
  startupId: string,
  file: Express.Multer.File,
) => {
  const filePath = `${config.CLOUDINARY_IMAGES_FOLDER_NAME}/chats/${startupId}`;
  const fileData = {
    url: '',
    key: '',
  };
  if (file) {
    const { secure_url, public_id } = await uploadFile(file, filePath);
    fileData.url = secure_url;
    fileData.key = public_id;
  }
  return await Chat.create({
    startupId: startupId,
    senderId: userId,
    senderRole: userRole,
    messageType: 'file',
    content: file.originalname,
    fileUrl: {
      url: fileData.url,
      key: fileData.key,
    },
    fileName: file.originalname,
    fileSize: file.size,
  });
};

export const getAllChats = async (id: string) => {
  const chatList = await Chat.find({ startupId: id }).populate(
    'senderId',
    'fullName profilePicture role',
  );
  return chatList;
};
