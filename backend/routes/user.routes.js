import { Router } from 'express';
import protect from '../middleware/protect.js';
import { getUsersForSidebar } from '../controllers/user.controller.js';

const router = Router();

router.get('/', protect, getUsersForSidebar);

const userRouter = router;
export default userRouter;
