import { Router } from 'express';
import { getMessages, sendMessage } from '../controllers/message.controller.js';
import protect from '../middleware/protect.js';

const router = Router();

// Get messages between current user and param user
router.get('/:id', protect, getMessages);
router.post('/send/:id', protect, sendMessage);

export default router;
