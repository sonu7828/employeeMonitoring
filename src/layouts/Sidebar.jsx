import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Clock,
    CalendarCheck,
    Activity,
    MapPin,
    CheckSquare,
    BarChart3,
    CreditCard,
    Bell,
    Users,
    Settings,
    ShieldCheck,
    ChevronLeft,
    ChevronRight,
    Monitor,
    X
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const cn = (...inputs) => twMerge(clsx(inputs));

const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { name: 'Time Tracking', icon: Clock, path: '/time-tracking' },
    { name: 'Attendance', icon: CalendarCheck, path: '/attendance' },
    { name: 'Activity Monitoring', icon: Activity, path: '/activity' },
    { name: 'Screenshot Monitoring', icon: Monitor, path: '/screenshots' },
    { name: 'Location Tracking', icon: MapPin, path: '/location' },
    { name: 'Tasks & Projects', icon: CheckSquare, path: '/tasks' },
    { name: 'Reports', icon: BarChart3, path: '/reports' },
    { name: 'Payroll', icon: CreditCard, path: '/payroll' },
    { name: 'Alerts', icon: Bell, path: '/alerts' },
    { name: 'Employees', icon: Users, path: '/employees' },
    { name: 'Compliance', icon: ShieldCheck, path: '/compliance' },
    { name: 'Settings', icon: Settings, path: '/settings' },
];

export function Sidebar({ collapsed, setCollapsed, onMobileClose }) {
    return (
        <aside
            className={cn(
                "h-full border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-all duration-300 ease-in-out",
                "w-[80vw] max-w-[300px] lg:max-w-none",
                collapsed ? "lg:w-20" : "lg:w-64"
            )}
        >
            <div className="flex h-16 items-center justify-between px-4 mt-2">
                {!collapsed && (
                    <div className="flex items-center gap-2 font-bold text-primary-600 dark:text-primary-400">
                        <Monitor size={32} />
                        <span className="text-xl">GuardEye</span>
                    </div>
                )}
                {collapsed && (
                    <div className="mx-auto text-primary-600 dark:text-primary-400">
                        <Monitor size={32} />
                    </div>
                )}
                <button
                    onClick={onMobileClose}
                    className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 rounded-lg"
                >
                    <X size={24} />
                </button>
            </div>

            <nav className="mt-6 flex flex-col gap-1 px-2 overflow-y-auto max-h-[calc(100vh-100px)] scrollbar-thin">
                {navItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        onClick={onMobileClose}
                        className={({ isActive }) => cn(
                            "flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-50",
                            isActive && "bg-primary-50 text-primary-600 dark:bg-primary-900/20 dark:text-primary-400",
                            collapsed && "justify-center"
                        )}
                        title={collapsed ? item.name : ""}
                    >
                        <item.icon size={22} />
                        {!collapsed && <span className="font-medium">{item.name}</span>}
                    </NavLink>
                ))}
            </nav>

            <button
                onClick={() => setCollapsed(!collapsed)}
                className="absolute -right-3 top-20 hidden lg:flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition-transform hover:scale-110 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"
            >
                {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
            </button>
        </aside>
    );
}
