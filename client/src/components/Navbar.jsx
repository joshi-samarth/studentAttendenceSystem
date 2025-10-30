import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const navigation = {
    admin: [
        { name: 'Dashboard', href: '/admin' },
        { name: 'Users', href: '/admin/users' },
        { name: 'Courses', href: '/admin/courses' },
    ],
    faculty: [
        { name: 'Dashboard', href: '/faculty' },
        { name: 'Create Class', href: '/faculty/create-class' },
        { name: 'Mark Attendance', href: '/faculty/mark-attendance' },
    ],
    student: [
        { name: 'Dashboard', href: '/student' },
        { name: 'My Attendance', href: '/student/attendance' },
    ],
};

export const Navbar = () => {
    const { user, logout } = useAuth();
    const [showMenu, setShowMenu] = useState(false);

    return (
        <nav className="bg-white shadow">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex">
                        <div className="flex-shrink-0 flex items-center">
                            <Link to="/" className="text-xl font-bold text-gray-800">
                                AMS
                            </Link>
                        </div>
                        <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                            {navigation[user.role].map((item) => (
                                <Link
                                    key={item.name}
                                    to={item.href}
                                    className="text-gray-500 hover:text-gray-700 px-3 py-2 rounded-md text-sm font-medium"
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center">
                        <div className="relative ml-3">
                            <button
                                onClick={() => setShowMenu(!showMenu)}
                                className="flex items-center text-sm rounded-full focus:outline-none"
                            >
                                <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
                                    {user.full_name[0].toUpperCase()}
                                </div>
                            </button>

                            {showMenu && (
                                <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 py-1 focus:outline-none">
                                    <div className="px-4 py-2 text-sm text-gray-700 border-b border-gray-100">
                                        {user.full_name}
                                    </div>
                                    <button
                                        onClick={() => {
                                            logout();
                                            setShowMenu(false);
                                        }}
                                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                    >
                                        Sign out
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Mobile menu */}
                <div className="sm:hidden">
                    <div className="pt-2 pb-3 space-y-1">
                        {navigation[user.role].map((item) => (
                            <Link
                                key={item.name}
                                to={item.href}
                                className="text-gray-500 hover:text-gray-700 block px-3 py-2 rounded-md text-base font-medium"
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </nav>
    );
};