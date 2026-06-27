/** @format */

import { Server } from 'socket.io';
import app from './app';
import connectDB from './config/database';
import http from 'http';
import { socketSetup } from './config/socket';
import config from './config/config';

const startServer = () => {
  try {
    const server = http.createServer(app);

    const io = new Server(server, {
      cors: {
        origin: [config.FRONTEND_URL],
        methods: ['GET', 'POST'],
        credentials: true,
      },
      connectionStateRecovery: {
        maxDisconnectionDuration: 2 * 60 * 1000, // 2 minutes
        skipMiddlewares: true,
      },
    });

    socketSetup(io);

    server.listen(process.env.PORT, () => {
      console.log(
        `✅ Server is running on http://localhost:${process.env.PORT}`,
      );
    });
  } catch (error: unknown) {
    console.error('Error starting server:', error);
    process.exit(1);
  }
};

connectDB()
  .then(() => {
    startServer();
  })
  .catch((error) => {
    console.error('Error connecting to database:', error);
    process.exit(1);
  });

process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  process.exit(1);
});
