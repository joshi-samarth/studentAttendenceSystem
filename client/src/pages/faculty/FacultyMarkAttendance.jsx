import { useState, useEffect } from 'react';
import { getCourses, getClassesByCourse, markAttendance } from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';

export default function FacultyMarkAttendance() {
    const { user } = useAuth();
    const [courses, setCourses] = useState([]);
    const [classes, setClasses] = useState([]);
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedCourse, setSelectedCourse] = useState('');
    const [selectedClass, setSelectedClass] = useState('');
    const [attendanceData, setAttendanceData] = useState([]);

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const response = await getCourses();
                const facultyCourses = response.data.filter(
                    (course) => course.faculty_id === user.id
                );
                setCourses(facultyCourses);
                if (facultyCourses.length > 0) {
                    setSelectedCourse(facultyCourses[0].id);
                }
            } catch (err) {
                setError(err.response?.data?.message || 'Failed to fetch courses');
            } finally {
                setLoading(false);
            }
        };

        fetchCourses();
    }, [user.id]);

    useEffect(() => {
        const fetchClasses = async () => {
            if (selectedCourse) {
                try {
                    const response = await getClassesByCourse(selectedCourse);
                    setClasses(response.data);
                    if (response.data.length > 0) {
                        setSelectedClass(response.data[0].id);
                    }
                } catch (err) {
                    setError(err.response?.data?.message || 'Failed to fetch classes');
                }
            }
        };

        fetchClasses();
    }, [selectedCourse]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await markAttendance({
                class_id: selectedClass,
                attendanceData,
            });
            setError(null);
            alert('Attendance marked successfully!');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to mark attendance');
        }
    };

    const handleAttendanceChange = (studentId, status) => {
        setAttendanceData((prev) => {
            const newData = [...prev];
            const existingIndex = newData.findIndex((item) => item.student_id === studentId);

            if (existingIndex !== -1) {
                newData[existingIndex].status = status;
            } else {
                newData.push({ student_id: studentId, status });
            }

            return newData;
        });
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
        <div className="max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">Mark Attendance</h1>

            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                    {error}
                </div>
            )}

            <div className="bg-white p-6 rounded shadow">
                <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Course</label>
                        <select
                            value={selectedCourse}
                            onChange={(e) => setSelectedCourse(e.target.value)}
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
                        <label className="block text-sm font-medium text-gray-700">Class</label>
                        <select
                            value={selectedClass}
                            onChange={(e) => setSelectedClass(e.target.value)}
                            className="mt-1 block w-full rounded border-gray-300 shadow-sm"
                        >
                            {classes.map((cls) => (
                                <option key={cls.id} value={cls.id}>
                                    {new Date(cls.class_date).toLocaleDateString()}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {students.length > 0 && (
                    <form onSubmit={handleSubmit}>
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Student Name
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Attendance
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {students.map((student) => (
                                    <tr key={student.id}>
                                        <td className="px-6 py-4 whitespace-nowrap">{student.full_name}</td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <select
                                                onChange={(e) =>
                                                    handleAttendanceChange(student.id, e.target.value)
                                                }
                                                defaultValue=""
                                                required
                                                className="mt-1 block w-full rounded border-gray-300 shadow-sm"
                                            >
                                                <option value="" disabled>
                                                    Select status
                                                </option>
                                                <option value="present">Present</option>
                                                <option value="absent">Absent</option>
                                            </select>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        <div className="mt-6">
                            <button
                                type="submit"
                                className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                            >
                                Submit Attendance
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}