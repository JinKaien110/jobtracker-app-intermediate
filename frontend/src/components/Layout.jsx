import React from 'react';
import { Link, Outlet, useLocation } from "react-router-dom";

function Layout() {
    const location = useLocation();

    const navItems = [
        { name: "Dashboard", path: "/dashboard"},
        { name: "Applications", path: "/applications"},
        { name: "Calendar", path: "/calendar"},
        { name: "Settings", path: "/settings"},
    ];

    return (
        

        
        <div className="flex min-h-screen bg-gray-100">
            {/* Sidebar */}
            <aside className="w-64 bg-gray-900 text-gray-100 flex flex-col">
                <div className="p-6 text-2xl font-bold border-b border-gray-700">
          Job Tracker
        </div>
                <nav className="flex-1 p-4">
                <ul className="space-y-3">
                    {navItems.map((item) => (
                        <li key={item.path}>
                            <Link to={item.path} className={`block px-4 py-2 rounded-lg transition ${location.pathname === item.path ? "bg-indigo-600 text-white" : "text-gray-300 hover:bg-gray-700 hover:text-white"}`}>
                            {item.name}
                            </Link>
                        </li>
                    ))}
                </ul>
                </nav>
                <div className="p-4 border-t border-gray-700 text-sm text-gray-400">
          © 2025 JobTracker
        </div>
            </aside>

            {/* Main content */}
            <main style={{ flex: 1, padding: "2rem"}}>
                <Outlet />
            </main>
        </div>
    );
}

export default Layout;