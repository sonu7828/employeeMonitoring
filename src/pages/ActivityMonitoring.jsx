import React from 'react';
import {
    Monitor,
    Globe,
    Zap,
    Lock,
    Shield,
    Layout,
    Clock,
    Smartphone,
    BarChart2
} from 'lucide-react';
import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid
} from 'recharts';
import { topApps } from '../data/mockData';

const UsageItem = ({ icon: Icon, name, time, percent, color }) => (
    <div className="flex items-center gap-4 py-3 border-b border-slate-100 dark:border-slate-800 last:border-0">
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-50 dark:bg-slate-800 ${color}`}>
            <Icon size={20} />
        </div>
        <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate dark:text-slate-200">{name}</p>
            <p className="text-xs text-slate-500">{time}</p>
        </div>
        <div className="text-right">
            <p className="text-sm font-bold">{percent}%</p>
            <div className="mt-1 h-1.5 w-16 bg-slate-100 rounded-full dark:bg-slate-800">
                <div className={`h-full rounded-full ${color.replace('text-', 'bg-')}`} style={{ width: `${percent}%` }}></div>
            </div>
        </div>
    </div>
);

export function ActivityMonitoring() {
    const pieData = [
        { name: 'Productive', value: 75, color: '#10b981' },
        { name: 'Neutral', value: 15, color: '#f59e0b' },
        { name: 'Distracting', value: 10, color: '#ef4444' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">Activity Monitoring</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Detailed breakdown of application and website usage.</p>
                </div>
                <div className="flex items-center justify-between md:justify-end gap-4 bg-white dark:bg-slate-900 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm w-full md:w-auto">
                    <div className="flex items-center gap-2">
                        <span className="text-xs md:text-sm font-medium">Privacy</span>
                        <div className="h-5 w-10 bg-emerald-500 rounded-full relative">
                            <div className="absolute right-0.5 top-0.5 h-4 w-4 bg-white rounded-full shadow-sm"></div>
                        </div>
                    </div>
                    <div className="h-6 w-px bg-slate-200 dark:bg-slate-700"></div>
                    <Lock size={18} className="text-slate-400" />
                </div>
            </div>

            <div className="grid gap-6 grid-cols-1 md:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-white p-4 md:p-6 dark:border-slate-800 dark:bg-slate-900">
                    <h3 className="text-base md:text-lg font-bold mb-6">Productivity Score</h3>
                    <div className="relative flex items-center justify-center">
                        <div className="h-48 w-48">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={pieData}
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {pieData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="absolute flex flex-col items-center">
                            <span className="text-4xl font-black text-emerald-500">82</span>
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Score</span>
                        </div>
                    </div>
                    <div className="mt-6 grid grid-cols-3 gap-2">
                        {pieData.map(item => (
                            <div key={item.name} className="flex flex-col items-center p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                                <span className="text-xs text-slate-500">{item.name}</span>
                                <span className="text-sm font-bold" style={{ color: item.color }}>{item.value}%</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="md:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                    <div className="mb-6 flex items-center justify-between">
                        <h3 className="text-lg font-bold">Activity Pulse</h3>
                        <div className="flex gap-2">
                            <div className="flex items-center gap-1.5">
                                <div className="h-2 w-2 rounded-full bg-emerald-500"></div>
                                <span className="text-xs text-slate-500">Active</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <div className="h-2 w-2 rounded-full bg-slate-200"></div>
                                <span className="text-xs text-slate-500">Idle</span>
                            </div>
                        </div>
                    </div>
                    <div className="h-[220px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={[
                                { hour: '9 AM', active: 45, idle: 15 },
                                { hour: '10 AM', active: 55, idle: 5 },
                                { hour: '11 AM', active: 60, idle: 0 },
                                { hour: '12 PM', active: 20, idle: 40 },
                                { hour: '1 PM', active: 50, idle: 10 },
                                { hour: '2 PM', active: 58, idle: 2 },
                                { hour: '3 PM', active: 52, idle: 8 },
                                { hour: '4 PM', active: 48, idle: 12 },
                            ]}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:stroke-slate-800" />
                                <XAxis dataKey="hour" axisLine={false} tickLine={false} fontSize={12} stroke="#94a3b8" />
                                <YAxis hide />
                                <Tooltip cursor={{ fill: '#f1f5f9' }} />
                                <Bar dataKey="active" stackId="a" fill="#0ea5e9" radius={[0, 0, 0, 0]} />
                                <Bar dataKey="idle" stackId="a" fill="#e2e8f0" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                    <div className="mb-4 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Layout className="text-primary-500" size={20} />
                            <h3 className="text-lg font-bold">Top Applications</h3>
                        </div>
                        <button className="text-sm text-primary-600 font-semibold hover:underline">View All</button>
                    </div>
                    <div className="divide-y divide-slate-50 dark:divide-slate-800">
                        <UsageItem icon={Monitor} name="Visual Studio Code" time="4h 12m" percent={45} color="text-blue-500" />
                        <UsageItem icon={Shield} name="Postman" time="1h 05m" percent={12} color="text-orange-500" />
                        <UsageItem icon={Zap} name="Slack" time="45m" percent={8} color="text-purple-500" />
                        <UsageItem icon={Layout} name="Figma" time="2h 20m" percent={25} color="text-pink-500" />
                        <UsageItem icon={Clock} name="Terminal" time="30m" percent={5} color="text-slate-700" />
                    </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                    <div className="mb-4 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Globe className="text-sky-500" size={20} />
                            <h3 className="text-lg font-bold">Top Websites</h3>
                        </div>
                        <button className="text-sm text-primary-600 font-semibold hover:underline">View All</button>
                    </div>
                    <div className="divide-y divide-slate-50 dark:divide-slate-800">
                        <UsageItem icon={Globe} name="github.com" time="2h 15m" percent={38} color="text-slate-900" />
                        <UsageItem icon={Globe} name="stackoverflow.com" time="1h 10m" percent={18} color="text-orange-600" />
                        <UsageItem icon={Globe} name="gmail.com" time="45m" percent={12} color="text-red-500" />
                        <UsageItem icon={Globe} name="notion.so" time="1h 30m" percent={22} color="text-slate-600" />
                        <UsageItem icon={Globe} name="linkedin.com" time="20m" percent={10} color="text-blue-700" />
                    </div>
                </div>
            </div>
        </div>
    );
}
