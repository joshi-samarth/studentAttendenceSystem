import express from 'express';
import { login, register, getProfile } from '../controllers/authController.js';
import { authMiddleware, roleMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.post('/login', login);
router.post('/register', authMiddleware, roleMiddleware('admin'), register);
router.get('/me', authMiddleware, getProfile);

export default router;