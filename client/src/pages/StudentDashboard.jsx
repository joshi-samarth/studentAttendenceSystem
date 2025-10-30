import React from 'react';
import { Link } from 'react-router-dom';

export default function StudentDashboard() {
    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Student Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Link to="/student/courses" className="p-4 bg-white rounded shadow">
                    My Courses
                </Link>
                <Link to="/student/attendance" className="p-4 bg-white rounded shadow">
                    My Attendance
                </Link>
            </div>
        </div>
    );
}
