import Class from '../models/Class.js';
import Course from '../models/Course.js';

export const createClass = async (req, res) => {
    try {
        const { course_id, class_date } = req.body;

        // Verify course exists
        const course = await Course.findByPk(course_id);
        if (!course) {
            return res.status(404).json({ message: 'Course not found' });
        }

        // Only admin or the course faculty can create class
        if (req.user.role !== 'admin' && course.faculty_id !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        const classRecord = await Class.create({ course_id, class_date });
        res.status(201).json(classRecord);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

export const getAllClasses = async (req, res) => {
    try {
        const classes = await Class.findAll();
        res.json(classes);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

export const getClassesByCourse = async (req, res) => {
    try {
        const { courseId } = req.params;
        const classes = await Class.findAll({ where: { course_id: courseId } });
        res.json(classes);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
