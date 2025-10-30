import Course from '../models/Course.js';
import User from '../models/User.js';

export const getAllCourses = async (req, res) => {
    try {
        const courses = await Course.findAll({
            include: [
                {
                    model: User,
                    as: 'faculty',
                    attributes: ['id', 'full_name', 'email'],
                },
            ],
        });
        res.json(courses);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

export const createCourse = async (req, res) => {
    try {
        const { course_name, course_code } = req.body;
        const faculty_id = req.user.id;

        const course = await Course.create({
            course_name,
            course_code,
            faculty_id,
        });

        res.status(201).json(course);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

export const updateCourse = async (req, res) => {
    try {
        const { id } = req.params;
        const { course_name, course_code } = req.body;

        const course = await Course.findByPk(id);
        if (!course) {
            return res.status(404).json({ message: 'Course not found' });
        }

        if (req.user.role !== 'admin' && course.faculty_id !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        await course.update({
            course_name,
            course_code,
        });

        res.json(course);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

export const deleteCourse = async (req, res) => {
    try {
        const { id } = req.params;

        const course = await Course.findByPk(id);
        if (!course) {
            return res.status(404).json({ message: 'Course not found' });
        }

        if (req.user.role !== 'admin' && course.faculty_id !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        await course.destroy();
        res.json({ message: 'Course deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};