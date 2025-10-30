import React from 'react';
import { Link } from 'react-router-dom';

export default function FacultyDashboard() {
    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Faculty Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Link to="/faculty/courses" className="p-4 bg-white rounded shadow">
                    My Courses
                </Link>
                <Link to="/faculty/attendance" className="p-4 bg-white rounded shadow">
                    Mark Attendance
                </Link>
            </div>
        </div>
    );
}
