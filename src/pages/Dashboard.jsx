import React from 'react';
import {
    Users,
    UserCheck,
    UserMinus,
    Clock,
    TrendingUp,
    AlertCircle
} from 'lucide-react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    Cell
} from 'recharts';
import { mockStats, employees, activities } from '../data/mockData';

const StatCard = ({ title, value, icon: Icon, trend, color }) => (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 transition-all hover:shadow-md">
        <div className="flex items-center justify-between">
            <div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
                <h3 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">{value}</h3>
            </div>
            <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${color}`}>
                <Icon size={24} />
            </div>
        </div>
        {trend && (
            <div className="mt-4 flex items-center gap-1 text-sm">
                <TrendingUp size={16} className="text-emerald-500" />
                <span className="font-semibold text-emerald-500">{trend}</span>
                <span className="text-slate-400 dark:text-slate-500">than yesterday</span>
            </div>
        )}
    </div>
);

export function Dashboard() {
    const handleExport = () => {
        const data = employees.map(emp => ({
            ID: emp.id,
            Name: emp.name,
            Role: emp.role,
            Department: emp.department,
            Status: emp.status
        }));

        const csvRows = [];
        const headers = Object.keys(data[0]);
        csvRows.push(headers.join(','));

        for (const row of data) {
            const values = headers.map(header => {
                const val = row[header];
                return `"${val}"`;
            });
            csvRows.push(values.join(','));
        }

        const csvContent = csvRows.join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', `EMS_Report_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">Organization Overview</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Real-time monitoring and productivity insights.</p>
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                    <button
                        onClick={handleExport}
                        className="flex-1 sm:flex-none rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs md:text-sm font-medium dark:bg-slate-900 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                    >
                        Export Report
                    </button>
                    {/* <button className="flex-1 sm:flex-none rounded-lg bg-primary-600 px-4 py-2 text-xs md:text-sm font-medium text-white hover:bg-primary-700 transition-colors">Download Apps</button> */}
                </div>
            </div>

            <div className="grid gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard
                    title="Active Employees"
                    value={mockStats.activeEmployees}
                    icon={Users}
                    trend="+5%"
                    color="bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400"
                />
                <StatCard
                    title="Online Now"
                    value={mockStats.online}
                    icon={UserCheck}
                    color="bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400"
                />
                <StatCard
                    title="Idle Today"
                    value={mockStats.idle}
                    icon={Clock}
                    color="bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400"
                />
                <StatCard
                    title="Total Hours"
                    value={mockStats.totalHours.today}
                    icon={TrendingUp}
                    trend="+2.4%"
                    color="bg-violet-50 text-violet-600 dark:bg-violet-900/20 dark:text-violet-400"
                />
            </div>

            <div className="grid gap-6 grid-cols-1 lg:grid-cols-3">
                <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-white p-4 md:p-6 dark:border-slate-800 dark:bg-slate-900">
                    <div className="mb-4 flex items-center justify-between">
                        <h3 className="text-base md:text-lg font-bold">Productivity Trend</h3>
                        <select className="rounded-lg border border-slate-200 p-1 text-xs md:text-sm dark:bg-slate-800 dark:border-slate-700">
                            <option>Last 7 days</option>
                            <option>Last 30 days</option>
                        </select>
                    </div>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={mockStats.productivityTrend}>
                                <defs>
                                    <linearGradient id="colorProd" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:stroke-slate-800" />
                                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="productivity"
                                    stroke="#0ea5e9"
                                    strokeWidth={2}
                                    fillOpacity={1}
                                    fill="url(#colorProd)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                    <h3 className="mb-4 text-lg font-bold">Recent Alerts</h3>
                    <div className="space-y-4">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="flex gap-4 border-b border-slate-100 pb-4 last:border-0 last:pb-0 dark:border-slate-800">
                                <div className="mt-1 h-8 w-8 shrink-0 flex items-center justify-center rounded-full bg-red-50 text-red-500 dark:bg-red-900/20">
                                    <AlertCircle size={16} />
                                </div>
                                <div>
                                    <p className="text-sm font-medium dark:text-slate-200">Late Login detected</p>
                                    <p className="text-xs text-slate-500">Alex Johnson logged in 45 mins late</p>
                                    <span className="mt-1 inline-block text-[10px] text-slate-400 uppercase tracking-wider">2 HPURS AGO</span>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="mt-6 w-full text-center text-sm font-semibold text-primary-600 hover:underline">View All Alerts</button>
                </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 overflow-hidden">
                <div className="p-6 border-b border-slate-200 dark:border-slate-800">
                    <h3 className="text-lg font-bold">In-Progress Tasks</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 dark:bg-slate-800/50">
                            <tr>
                                <th className="px-6 py-4 text-xs font-semibold uppercase text-slate-500">Task Name</th>
                                <th className="px-6 py-4 text-xs font-semibold uppercase text-slate-500">Project</th>
                                <th className="px-6 py-4 text-xs font-semibold uppercase text-slate-500">Assignee</th>
                                <th className="px-6 py-4 text-xs font-semibold uppercase text-slate-500">Status</th>
                                <th className="px-6 py-4 text-xs font-semibold uppercase text-slate-500">Progress</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {[1, 2, 3, 4].map((i) => (
                                <tr key={i} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                                    <td className="px-6 py-4 text-sm font-medium">Develop Authentication Module</td>
                                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">FinTech App</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <div className="h-6 w-6 rounded-full bg-slate-200"></div>
                                            <span className="text-sm">John Doe</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="rounded-full bg-amber-50 px-2 py-1 text-xs font-medium text-amber-600 dark:bg-amber-900/20">In Progress</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="w-32 h-2 bg-slate-100 rounded-full dark:bg-slate-800">
                                            <div className="h-full bg-primary-500 rounded-full" style={{ width: '65%' }}></div>
                                        </div>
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
