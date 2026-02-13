import React, { useState } from 'react';
import { Play, Square, Plus, MoreHorizontal, Clock, Coffee, AlertTriangle } from 'lucide-react';

const ProgressBar = ({ value, label, sublabel, color }) => (
    <div className="space-y-2">
        <div className="flex justify-between text-sm">
            <span className="font-medium text-slate-700 dark:text-slate-300">{label}</span>
            <span className="text-slate-500">{sublabel}</span>
        </div>
        <div className="h-2 w-full bg-slate-100 rounded-full dark:bg-slate-800 overflow-hidden">
            <div className={`h-full ${color} rounded-full`} style={{ width: `${value}%` }}></div>
        </div>
    </div>
);

export function TimeTracking() {
    const [isTracking, setIsTracking] = useState(false);
    const [seconds, setSeconds] = useState(0);

    React.useEffect(() => {
        let interval = null;
        if (isTracking) {
            interval = setInterval(() => {
                setSeconds(prev => prev + 1);
            }, 1000);
        } else {
            clearInterval(interval);
        }
        return () => clearInterval(interval);
    }, [isTracking]);

    const formatTime = (totalSeconds) => {
        const h = Math.floor(totalSeconds / 3600).toString().padStart(2, '0');
        const m = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2, '0');
        const s = (totalSeconds % 60).toString().padStart(2, '0');
        return `${h}:${m}:${s}`;
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">Time Tracking</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Track and manage your daily activities.</p>
                </div>
                <div className="flex items-center gap-2 text-xs md:text-sm text-slate-500 bg-slate-100 dark:bg-slate-900 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 w-full sm:w-auto">
                    <Clock size={16} />
                    <span>Local time: 10:45 AM</span>
                </div>
            </div>

            <div className="grid gap-6 grid-cols-1 lg:grid-cols-4">
                <div className="lg:col-span-1 flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                    <div className={`mb-4 flex h-32 w-32 items-center justify-center rounded-full border-8 transition-colors ${isTracking ? "border-emerald-100 dark:border-emerald-900/30" : "border-primary-100 dark:border-primary-900/30"}`}>
                        <span className={`text-2xl font-mono font-bold ${isTracking ? "text-emerald-600" : ""}`}>{formatTime(seconds)}</span>
                    </div>

                    <h3 className="text-lg font-bold mb-1">Current Task</h3>
                    <p className="text-sm text-slate-500 mb-6">Internal Meeting - Design Review</p>

                    <div className="flex gap-4">
                        <button
                            onClick={() => setIsTracking(!isTracking)}
                            className={`flex h-14 w-14 items-center justify-center rounded-full transition-all shadow-lg ${isTracking
                                ? "bg-red-500 text-white hover:bg-red-600 scale-105"
                                : "bg-primary-600 text-white hover:bg-primary-700"
                                }`}
                        >
                            {isTracking ? <Square fill="white" /> : <Play fill="white" />}
                        </button>
                        <button className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400">
                            <Coffee size={24} />
                        </button>
                    </div>
                </div>

                <div className="lg:col-span-3 rounded-2xl border border-slate-200 bg-white p-4 md:p-6 dark:border-slate-800 dark:bg-slate-900">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-base md:text-lg font-bold">Today's Summary</h3>
                        <button className="flex items-center gap-2 text-xs md:text-sm text-primary-600 font-semibold">
                            <Plus size={16} /> Add Manual Entry
                        </button>
                    </div>

                    <div className="grid gap-8 grid-cols-1 md:grid-cols-2">
                        <div className="space-y-6">
                            <ProgressBar label="Scheduled Hours" sublabel="6h / 8h" value={75} color="bg-primary-500" />
                            <ProgressBar label="Active Work" sublabel="5h 15m" value={65} color="bg-emerald-500" />
                            <ProgressBar label="Idle Time" sublabel="45m" value={20} color="bg-amber-400" />
                            <ProgressBar label="Overtime" sublabel="0h 00m" value={0} color="bg-red-400" />
                        </div>

                        <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/50">
                            <div className="flex items-start gap-3">
                                <AlertTriangle className="text-amber-500 mt-1" size={20} />
                                <div>
                                    <p className="text-sm font-semibold">Long Idle Period Detected</p>
                                    <p className="text-xs text-slate-500 mt-1">You were idle for 25 minutes between 11:30 AM and 11:55 AM. Would you like to classify this time?</p>
                                    <div className="mt-3 flex gap-2">
                                        <button className="px-3 py-1 bg-white border border-slate-200 text-xs rounded-md dark:bg-slate-900 dark:border-slate-700">Classify as Break</button>
                                        <button className="px-3 py-1 bg-white border border-slate-200 text-xs rounded-md dark:bg-slate-900 dark:border-slate-700">Delete Time</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between border-b border-slate-100 p-6 dark:border-slate-800">
                    <h3 className="text-lg font-bold">Recent Entries</h3>
                    <div className="flex gap-2">
                        <button className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium dark:border-slate-800">Day View</button>
                        <button className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium bg-slate-900 text-white dark:bg-white dark:text-slate-900">Week View</button>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 dark:bg-slate-800/50">
                            <tr>
                                <th className="px-6 py-4 text-xs font-semibold uppercase text-slate-400">Date</th>
                                <th className="px-6 py-4 text-xs font-semibold uppercase text-slate-400">Task / Project</th>
                                <th className="px-6 py-4 text-xs font-semibold uppercase text-slate-400">Duration</th>
                                <th className="px-6 py-4 text-xs font-semibold uppercase text-slate-400">Status</th>
                                <th className="px-6 py-4 text-xs font-semibold uppercase text-slate-400"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {[1, 2, 3].map((item) => (
                                <tr key={item} className="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                                    <td className="px-6 py-4 text-sm whitespace-nowrap">
                                        <p className="font-semibold text-slate-900 dark:text-slate-200 underline decoration-slate-200 underline-offset-4 decoration-2">Feb 14, 2026</p>
                                        <p className="text-xs text-slate-500">Tuesday</p>
                                    </td>
                                    <td className="px-6 py-4">
                                        <p className="text-sm font-medium">Researching Competitor Pricing</p>
                                        <p className="text-xs text-slate-400">Project: Marketing Strategy</p>
                                    </td>
                                    <td className="px-6 py-4 text-sm font-mono">03:45:12</td>
                                    <td className="px-6 py-4">
                                        <span className="inline-flex rounded-full bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-600 dark:bg-emerald-900/20 uppercase tracking-tighter">Verified</span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-slate-400 hover:text-slate-600 transition-opacity">
                                            <MoreHorizontal size={20} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
