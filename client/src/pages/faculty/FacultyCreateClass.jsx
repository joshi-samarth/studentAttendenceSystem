import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCourses, createClass } from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';

export default function FacultyCreateClass() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [formData, setFormData] = useState({
        course_id: '',
        class_date: new Date().toISOString().split('T')[0],
    });

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const response = await getCourses();
                // Filter courses where the faculty is the current user
                const facultyCourses = response.data.filter(
                    (course) => course.faculty_id === user.id
                );
                setCourses(facultyCourses);
                if (facultyCourses.length > 0) {
                    setFormData((prev) => ({ ...prev, course_id: facultyCourses[0].id }));
                }
            } catch (err) {
                setError(err.response?.data?.message || 'Failed to fetch courses');
            } finally {
                setLoading(false);
            }
        };

        fetchCourses();
    }, [user.id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createClass(formData);
            navigate('/faculty/mark-attendance');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create class');
        }
    };

    if (loading) return <div>Loading...</div>;

    if (courses.length === 0) {
        return (
            <div className="text-center">
                <p className="text-xl">No courses assigned to you yet.</p>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">Create New Class</h1>

            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow">
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Course</label>
                        <select
                            value={formData.course_id}
                            onChange={(e) => setFormData({ ...formData, course_id: e.target.value })}
                            required
                            className="mt-1 block w-full rounded border-gray-300 shadow-sm"
                        >
                            {courses.map((course) => (
                                <option key={course.id} value={course.id}>
                                    {course.course_name} ({course.course_code})
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Class Date</label>
                        <input
                            type="date"
                            value={formData.class_date}
                            onChange={(e) => setFormData({ ...formData, class_date: e.target.value })}
                            required
                            className="mt-1 block w-full rounded border-gray-300 shadow-sm"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                    >
                        Create Class
                    </button>
                </div>
            </form>
        </div>
    );
}