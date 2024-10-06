import Conversation from '../models/conversation.model.js';
import Message from '../models/message.model.js';
import { getReceiverSocketId, io } from '../socket/socket.js';

export const sendMessage = async (req, res) => {
  try {
    const { message } = req.body;
    const { id: receiverId } = req.params;
    const senderId = req.user.id;

    let conversation = await Conversation.findOne({
      participants: { $all: [senderId, receiverId] },
    });

    if (!conversation) {
      conversation = await Conversation.create({
        participants: [senderId, receiverId],
      });
    }

    const newMessage = await Message.create({
      senderId,
      receiverId,
      message,
    });

    conversation.messages.push(newMessage.id);
    await conversation.save();

    // Send event to the receiver if it is online
    // io.to(<socket_id>) is used to send events to specific client
    const receiverSocketId = getReceiverSocketId(receiverId);
    if (receiverSocketId) {
      io.to(receiverSocketId).emit('new-message', newMessage);
    }

    res.status(201).json({
      status: 'success',
      message: newMessage,
    });
  } catch (err) {
    console.error('Error in sendMessage controller', err.message);
    res.status(500).json({
      status: 'error',
      error: 'Internal server error',
    });
  }
};

export const getMessages = async (req, res) => {
  try {
    const senderId = req.user.id;
    const { id: userToChatId } = req.params;

    const conversation = await Conversation.findOne({
      participants: { $all: [senderId, userToChatId] },
    }).populate('messages');

    const messages = conversation?.messages || [];

    res.status(200).json({
      status: 'success',
      messages,
    });
  } catch (err) {
    console.error('Error in getMessages controller', err.message);
    res.status(500).json({
      status: 'error',
      error: 'Internal server error',
    });
  }
};
