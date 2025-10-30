import { useState, useEffect } from 'react';
import { getStudentAttendance } from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';

export default function StudentAttendance() {
    const { user } = useAuth();
    const [attendance, setAttendance] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchAttendance = async () => {
            try {
                const response = await getStudentAttendance(user.id);
                const attendanceData = response.data;

                // Group by course
                const groupedData = attendanceData.reduce((acc, record) => {
                    const courseId = record.class.course.id;
                    if (!acc[courseId]) {
                        acc[courseId] = {
                            courseName: record.class.course.course_name,
                            courseCode: record.class.course.course_code,
                            faculty: record.class.course.faculty.full_name,
                            total: 0,
                            present: 0,
                            records: [],
                        };
                    }

                    acc[courseId].total++;
                    if (record.status === 'present') {
                        acc[courseId].present++;
                    }
                    acc[courseId].records.push({
                        date: new Date(record.class.class_date).toLocaleDateString(),
                        status: record.status,
                    });

                    return acc;
                }, {});

                setAttendance(Object.values(groupedData));
                setError(null);
            } catch (err) {
                setError(err.response?.data?.message || 'Failed to fetch attendance');
            } finally {
                setLoading(false);
            }
        };

        fetchAttendance();
    }, [user.id]);

    if (loading) return <div>Loading...</div>;

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">My Attendance</h1>

            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                    {error}
                </div>
            )}

            {attendance.length === 0 ? (
                <div className="text-center">
                    <p className="text-xl">No attendance records found.</p>
                </div>
            ) : (
                <div className="space-y-6">
                    {attendance.map((course) => (
                        <div key={course.courseCode} className="bg-white p-6 rounded shadow">
                            <div className="mb-4">
                                <h2 className="text-xl font-semibold">
                                    {course.courseName} ({course.courseCode})
                                </h2>
                                <p className="text-gray-600">Faculty: {course.faculty}</p>
                                <p className="text-gray-600">
                                    Attendance: {((course.present / course.total) * 100).toFixed(2)}%
                                    ({course.present}/{course.total} classes)
                                </p>
                            </div>

                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Date
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Status
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {course.records.map((record, idx) => (
                                        <tr key={idx}>
                                            <td className="px-6 py-4 whitespace-nowrap">{record.date}</td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span
                                                    className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${record.status === 'present'
                                                            ? 'bg-green-100 text-green-800'
                                                            : 'bg-red-100 text-red-800'
                                                        }`}
                                                >
                                                    {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}