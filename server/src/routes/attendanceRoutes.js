import express from 'express';
import {
    markAttendance,
    getClassAttendance,
    getStudentAttendance,
} from '../controllers/attendanceController.js';
import { authMiddleware, roleMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.use(authMiddleware);

router.post('/mark', roleMiddleware('admin', 'faculty'), markAttendance);
router.get('/class/:classId', getClassAttendance);
router.get('/student/:studentId', getStudentAttendance);

export default router;