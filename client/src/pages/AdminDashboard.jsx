import React from 'react';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Link to="/admin/users" className="p-4 bg-white rounded shadow">
                    Manage Users
                </Link>
                <Link to="/admin/courses" className="p-4 bg-white rounded shadow">
                    Manage Courses
                </Link>
                <Link to="#" className="p-4 bg-white rounded shadow">
                    Attendance Reports
                </Link>
            </div>
        </div>
    );
}
