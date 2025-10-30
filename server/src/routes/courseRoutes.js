import express from 'express';
import {
    getAllCourses,
    createCourse,
    updateCourse,
    deleteCourse,
} from '../controllers/courseController.js';
import { authMiddleware, roleMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.use(authMiddleware);

router.get('/', getAllCourses);
router.post('/', roleMiddleware('admin', 'faculty'), createCourse);
router.put('/:id', roleMiddleware('admin', 'faculty'), updateCourse);
router.delete('/:id', roleMiddleware('admin', 'faculty'), deleteCourse);

export default router;