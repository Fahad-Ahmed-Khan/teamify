/** @format */

import { Request, Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import ErrorHandler from '../utils/errorHandler';
import { getAllChats, uploadChatFile } from '../services/chat.services';

export const handleGetAllChats = asyncHandler(
  async (req: Request, res: Response) => {
    const user = req.user;
    const { id } = req.params;
    if (!user) {
      throw new ErrorHandler('Unauthorized', 401);
    }
    const chats = await getAllChats(id);
    res.status(200).json({
      data: chats,
    });
  },
);

export const handleUploadChatFile = asyncHandler(
  async (req: Request, res: Response) => {
    const user = req.user;
    const { startupId } = req.body as { startupId: string };
    const file = req.file;
    if (!user) {
      throw new ErrorHandler('Unauthorized', 401);
    }
    if (!file) {
      throw new ErrorHandler('Please upload file', 400);
    }
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    const chat = await uploadChatFile(user.id, user?.role, startupId, file);
    res.status(200).json({
      data: chat,
    });
  },
);
