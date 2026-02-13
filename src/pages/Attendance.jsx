import React, { useState } from 'react';
import {
    Calendar as CalendarIcon,
    Clock,
    AlertCircle,
    Plus,
    ChevronLeft,
    ChevronRight,
    Users,
    Fingerprint,
    CalendarCheck,
    Coffee
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { attendanceData, shifts, leaveSummary } from '../data/mockData';

const cn = (...inputs) => twMerge(clsx(inputs));

const StatCard = ({ title, value, icon: Icon, color, subValue }) => (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between mb-4">
            <div className={cn("p-2.5 rounded-xl", color)}>
                <Icon size={22} />
            </div>
            {subValue && <span className="text-xs font-semibold text-slate-500">{subValue}</span>}
        </div>
        <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</h3>
        <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">{value}</p>
    </div>
);

export function Attendance() {
    const [view, setView] = useState('calendar'); // calendar, schedule, leave
    const [currentMonth, setCurrentMonth] = useState('February 2026');

    return (
        <div className="space-y-6 pb-20">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Attendance Management</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Track presence, shifts, and leave records.</p>
                </div>
                <div className="flex gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
                    <button
                        onClick={() => setView('calendar')}
                        className={cn("px-4 py-2 text-sm font-medium rounded-lg transition-all", view === 'calendar' ? "bg-white text-primary-600 shadow-sm dark:bg-slate-700 dark:text-primary-400" : "text-slate-500 hover:text-slate-700")}
                    >
                        Calendar
                    </button>
                    <button
                        onClick={() => setView('schedule')}
                        className={cn("px-4 py-2 text-sm font-medium rounded-lg transition-all", view === 'schedule' ? "bg-white text-primary-600 shadow-sm dark:bg-slate-700 dark:text-primary-400" : "text-slate-500 hover:text-slate-700")}
                    >
                        Shift Schedule
                    </button>
                    <button
                        onClick={() => setView('leave')}
                        className={cn("px-4 py-2 text-sm font-medium rounded-lg transition-all", view === 'leave' ? "bg-white text-primary-600 shadow-sm dark:bg-slate-700 dark:text-primary-400" : "text-slate-500 hover:text-slate-700")}
                    >
                        Leave Mgmt
                    </button>
                </div>
            </div>

            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard title="Avg. Punctuality" value="94.2%" icon={Clock} color="bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20" subValue="+2.1%" />
                <StatCard title="Late Arrivals" value="03" icon={AlertCircle} color="bg-amber-50 text-amber-600 dark:bg-amber-900/20" subValue="This Month" />
                <StatCard title="Leave Balance" value={leaveSummary.available} icon={CalendarCheck} color="bg-blue-50 text-blue-600 dark:bg-blue-900/20" subValue="Days Left" />
                <StatCard title="Active Shift" value="Morning" icon={Coffee} color="bg-purple-50 text-purple-600 dark:bg-purple-900/20" subValue="09:00 - 18:00" />
            </div>

            {view === 'calendar' && (
                <div className="grid gap-6 grid-cols-1 lg:grid-cols-3">
                    <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-lg font-bold">Attendance Calendar</h3>
                            <div className="flex items-center gap-4">
                                <span className="text-sm font-medium text-slate-500">{currentMonth}</span>
                                <div className="flex gap-1">
                                    <button className="p-1 border border-slate-200 rounded-md hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"><ChevronLeft size={18} /></button>
                                    <button className="p-1 border border-slate-200 rounded-md hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"><ChevronRight size={18} /></button>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-7 gap-px rounded-lg bg-slate-200 dark:bg-slate-800 shadow-sm overflow-hidden">
                            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                                <div key={day} className="bg-slate-50 dark:bg-slate-800 py-3 text-center text-xs font-bold text-slate-500 uppercase">
                                    {day}
                                </div>
                            ))}
                            {[...Array(31)].map((_, i) => {
                                const dayNum = i + 1;
                                const attendanceValue = attendanceData.find(d => new Date(d.date).getDate() === dayNum);
                                return (
                                    <div key={i} className="bg-white dark:bg-slate-900 min-h-[100px] p-2 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors relative group">
                                        <span className="text-sm font-semibold text-slate-400 group-hover:text-primary-500 transition-colors">{dayNum}</span>
                                        {attendanceValue && (
                                            <div className="mt-1 space-y-1">
                                                {attendanceValue.status === 'present' && (
                                                    <div className={cn("text-[10px] p-1 rounded font-medium", attendanceValue.late ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700")}>
                                                        {attendanceValue.checkIn} {attendanceValue.late && '(L)'}
                                                    </div>
                                                )}
                                                {attendanceValue.status === 'leave' && (
                                                    <div className="text-[10px] p-1 rounded font-medium bg-red-100 text-red-700">
                                                        {attendanceValue.type}
                                                    </div>
                                                )}
                                                {attendanceValue.status === 'holiday' && (
                                                    <div className="text-[10px] p-1 rounded font-medium bg-slate-100 text-slate-600">
                                                        {attendanceValue.name || 'Holiday'}
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                            <h3 className="text-lg font-bold mb-4">Live Monitoring Rules</h3>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                                            <Fingerprint size={20} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold">Biometric Sync</p>
                                            <p className="text-xs text-slate-500">Auto clock-in active</p>
                                        </div>
                                    </div>
                                    <div className="h-5 w-10 bg-emerald-500 rounded-full relative">
                                        <div className="absolute right-0.5 top-0.5 h-4 w-4 bg-white rounded-full"></div>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                                            <AlertCircle size={20} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold">Late Arrival Warning</p>
                                            <p className="text-xs text-slate-500">Notify after 15m delay</p>
                                        </div>
                                    </div>
                                    <div className="h-5 w-10 bg-emerald-500 rounded-full relative">
                                        <div className="absolute right-0.5 top-0.5 h-4 w-4 bg-white rounded-full"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                            <h3 className="text-lg font-bold mb-4">Upcoming Shifts</h3>
                            <div className="space-y-4">
                                {shifts.map(shift => (
                                    <div key={shift.id} className="flex flex-col gap-2 p-4 rounded-xl border border-slate-100 hover:border-primary-200 transition-all dark:border-slate-800 dark:hover:border-primary-900">
                                        <div className="flex items-center justify-between">
                                            <span className={cn("px-2 py-0.5 text-[10px] font-bold text-white uppercase rounded", shift.color)}>{shift.name}</span>
                                            <Plus size={16} className="text-slate-400 cursor-pointer" />
                                        </div>
                                        <p className="text-sm font-semibold">{shift.time}</p>
                                        <div className="flex items-center gap-1.5 mt-1">
                                            <div className="flex -space-x-1.5">
                                                {[1, 2, 3].map(i => (
                                                    <div key={i} className="h-6 w-6 rounded-full border-2 border-white bg-slate-100 dark:border-slate-900 overflow-hidden">
                                                        <img src={`https://i.pravatar.cc/150?u=${i + shift.id}`} alt="user" />
                                                    </div>
                                                ))}
                                            </div>
                                            <span className="text-xs text-slate-500 font-medium">+15 employees</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {view === 'schedule' && (
                <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
                    <CalendarIcon size={48} className="mx-auto text-slate-300 mb-4" />
                    <h3 className="text-xl font-bold mb-2">Detailed Shift Scheduling</h3>
                    <p className="text-slate-500 max-w-md mx-auto">This UI would allow drag-and-drop shift assignments, conflict detection, and weekly rota planning for departments.</p>
                </div>
            )}

            {view === 'leave' && (
                <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
                    <CalendarCheck size={48} className="mx-auto text-slate-300 mb-4" />
                    <h3 className="text-xl font-bold mb-2">Leave & Holiday Management</h3>
                    <p className="text-slate-500 max-w-md mx-auto">Manage annual leaves, sick leaves, and public holidays with approval workflows and balance tracking.</p>
                </div>
            )}
        </div>
    );
}
