import express from 'express';
import { createClass, getAllClasses, getClassesByCourse } from '../controllers/classController.js';
import { authMiddleware, roleMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.use(authMiddleware);

router.get('/', getAllClasses);
router.post('/', roleMiddleware('admin', 'faculty'), createClass);
router.get('/course/:courseId', getClassesByCourse);

export default router;
