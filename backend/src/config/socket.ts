/** @format */

import { DefaultEventsMap, Server, Socket } from 'socket.io';
import { chatEventHandler } from '../events/ChatEvents';

export const socketSetup = (
  io: Server<DefaultEventsMap, DefaultEventsMap, DefaultEventsMap, unknown>,
) => {
  io.on('connection', (socket: Socket) => {
    console.log('✅ Socket connected:', socket.id);

    chatEventHandler(io, socket);
  });
};
