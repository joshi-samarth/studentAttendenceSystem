import Attendance from '../models/Attendance.js';
import Class from '../models/Class.js';
import Course from '../models/Course.js';
import User from '../models/User.js';

export const markAttendance = async (req, res) => {
    try {
        const { class_id, attendanceData } = req.body;

        const classRecord = await Class.findByPk(class_id, {
            include: [{ model: Course, as: 'course' }],
        });

        if (!classRecord) {
            return res.status(404).json({ message: 'Class not found' });
        }

        if (
            req.user.role !== 'admin' &&
            classRecord.course.faculty_id !== req.user.id
        ) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        const attendance = await Promise.all(
            attendanceData.map((data) =>
                Attendance.create({
                    class_id,
                    student_id: data.student_id,
                    status: data.status,
                })
            )
        );

        res.status(201).json(attendance);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

export const getClassAttendance = async (req, res) => {
    try {
        const { classId } = req.params;

        const attendance = await Attendance.findAll({
            where: { class_id: classId },
            include: [
                {
                    model: User,
                    as: 'student',
                    attributes: ['id', 'full_name', 'email'],
                },
            ],
        });

        res.json(attendance);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

export const getStudentAttendance = async (req, res) => {
    try {
        const { studentId } = req.params;

        if (req.user.role === 'student' && req.user.id !== parseInt(studentId)) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        const attendance = await Attendance.findAll({
            where: { student_id: studentId },
            include: [
                {
                    model: Class,
                    as: 'class',
                    include: [
                        {
                            model: Course,
                            as: 'course',
                            include: [
                                {
                                    model: User,
                                    as: 'faculty',
                                    attributes: ['id', 'full_name'],
                                },
                            ],
                        },
                    ],
                },
            ],
        });

        res.json(attendance);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};