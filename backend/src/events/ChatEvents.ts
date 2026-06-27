/** @format */

import { DefaultEventsMap, Server, Socket } from 'socket.io';
import Chat from '../models/Chat';
import Idea from '../models/Idea';
import { IUser } from '../models/User';
import { Types } from 'mongoose';
import { Notification } from '../models/Notification';
import { getNotificationLink } from '../utils/getNotificationLink';

interface SendMessageType {
  messageId: string;
  startupId: string;
  userId: string;
  role: string;
  messageType: 'file' | 'text';
  message: string | File;
}

interface PopulatedUser {
  _id: Types.ObjectId;
  role: string;
}

interface PopulatedMember {
  user: PopulatedUser;
}

export const chatEventHandler = (
  io: Server<DefaultEventsMap, DefaultEventsMap, DefaultEventsMap, unknown>,
  socket: Socket,
) => {
  socket.on('joinRoom', (startupId: string) => {
    void socket.join(startupId);
    console.log(`🟢 ${socket.id} joined room ${startupId}`);
  });

  socket.on('joinUserRoom', (userId: string) => {
    void socket.join(userId);
    console.log(`✅ ${socket.id} joined personal room ${userId}`);
  });

  socket.on('sendMessage', async (data: SendMessageType) => {
    const { message, messageType, startupId, userId, messageId, role } = data;
    if (messageType === 'text') {
      const newMessage = await Chat.create({
        startupId: startupId,
        senderId: userId,
        senderRole: role,
        messageType: messageType,
        content: message,
      });
      const messageChat = await Chat.findById(newMessage._id)
        .populate<{
          senderId: IUser;
        }>('senderId', 'fullName profilePicture role')
        .lean()
        .exec();

      io.to(startupId).emit('newMessage', messageChat);

      const senderFullName = messageChat?.senderId.fullName;

      // Create notification for all other room members
      await createMessageNotification(
        startupId,
        userId,
        senderFullName || '',
        message as string,
        io,
      );
    }
    if (messageType === 'file') {
      const messageChat = await Chat.findById(messageId).populate(
        'senderId',
        'fullName profilePicture role',
      );
      io.to(startupId).emit('newMessage', messageChat);
    }
  });

  socket.on(
    'typing',
    ({ startupId, user }: { startupId: string; user: unknown }) => {
      socket.to(startupId).emit('typing', { user });
    },
  );
};

export const createMessageNotification = async (
  startupId: string,
  senderId: string,
  senderFullName: string,
  message: string,
  io: Server<DefaultEventsMap, DefaultEventsMap, DefaultEventsMap, unknown>,
) => {
  try {
    // 1. Find the startup and get team members
    const startup = await Idea.findById(startupId)
      .select('founder teamMembers interestedUsers')
      .populate([
        {
          path: 'teamMembers.user',
          select: '_id  role', // Select only the fields you need
        },
        {
          path: 'interestedUsers.user',
          select: '_id  role', // Select only the fields you need
        },
      ])
      .lean()
      .exec();

    if (!startup) {
      console.error('Startup not found');
      return;
    }

    // Type assertion after populate+lean
    const allMembers = [
      ...startup.teamMembers,
      ...startup.interestedUsers,
    ] as unknown as PopulatedMember[];

    const validMembers = allMembers
      .filter((member) => !!member.user)
      .map((member) => ({
        id: member.user._id.toString(),
        role: member.user.role,
      }));

    validMembers.push({ id: startup.founder.toString(), role: 'founder' });

    const uniqueMembers = [
      ...new Map(validMembers.map((member) => [member.id, member])).values(),
    ];

    const notificationPromises = uniqueMembers.map(async (member) => {
      if (!member) return null;
      if (member.id == senderId) return;
      const userId = member?.id.toString();
      const truncatedMessage =
        message.length > 30 ? `${message.substring(0, 30)}...` : message;

      const link: string = getNotificationLink(member.role, startupId);

      const notification = await Notification.create({
        userId,
        message: `${senderFullName}: ${truncatedMessage}`,
        type: 'info',
        link: link,
        relatedStartup: startupId,
        relatedUser: senderId,
      });

      // Send real-time notification
      io.emit('new-notification', notification);
      return notification;
    });

    // // 4. Wait for all notifications to complete
    const results = await Promise.all(notificationPromises);
    return results;
  } catch (error) {
    console.error('Error in createMessageNotification:', error);
    throw new Error('Failed to create notifications');
  }
};
