import cookieParser from 'cookie-parser';
import express from 'express';
import morgan from 'morgan';
import connectToMongoDB from './db/connectToMongoDB.js';
import authRouter from './routes/auth.routes.js';
import messageRouter from './routes/message.routes.js';
import userRouter from './routes/user.routes.js';
import { app, server } from './socket/socket.js';

app.use(morgan('dev'));
app.use(express.json());
app.use(cookieParser());

app.get('/', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Hello from server.',
  });
});

app.use('/api/auth', authRouter);
app.use('/api/messages', messageRouter);
app.use('/api/users', userRouter);

const PORT = process.env.PORT || 8080;
server.listen(PORT, () => {
  connectToMongoDB();
  console.log(`Server is running on port ${PORT}...`);
});
