import React, { useState } from 'react';
import {
    FileText,
    Download,
    Filter,
    Calendar,
    PieChart as PieChartIcon,
    Clock,
    Users,
    Zap,
    Search,
    ChevronDown,
    ExternalLink,
    FileSpreadsheet,
    FileImage,
    LayoutDashboard,
    Shield
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import {
    teamTimeReports,
    appUsageDetails,
    payrollTimesheets,
    heatmapData,
    topApps
} from '../data/mockData';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell,
    AreaChart,
    Area
} from 'recharts';

const cn = (...inputs) => twMerge(clsx(inputs));

const ReportCard = ({ title, description, icon: Icon, onClick }) => (
    <div
        onClick={onClick}
        className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary-500 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 cursor-pointer"
    >
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 text-slate-600 transition-colors group-hover:bg-primary-50 group-hover:text-primary-600 dark:bg-slate-800 dark:text-slate-400 dark:group-hover:bg-primary-900/20">
            <Icon size={24} />
        </div>
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{description}</p>
        <div className="mt-4 flex items-center gap-2 text-xs font-bold text-primary-600 opacity-0 transition-opacity group-hover:opacity-100">
            Generate Report <ExternalLink size={12} />
        </div>
    </div>
);

const HeatmapCell = ({ value }) => {
    let color = 'bg-slate-100 dark:bg-slate-800';
    if (value > 90) color = 'bg-emerald-600 text-white';
    else if (value > 70) color = 'bg-emerald-400 text-white';
    else if (value > 40) color = 'bg-emerald-200 text-emerald-900';
    else if (value > 10) color = 'bg-amber-100 text-amber-900';

    return (
        <div className={cn("h-8 w-full rounded-sm flex items-center justify-center text-[8px] font-bold transition-all hover:scale-110 cursor-help", color)}>
            {value > 0 ? value : ''}
        </div>
    );
};

export function Reports() {
    const [activeTab, setActiveTab] = useState('overview'); // overview, generator, timesheets, heatmap
    const [searchQuery, setSearchQuery] = useState('');

    const handleExport = (data, filename) => {
        const headers = ["ID,Employee,Hours,Overtime,Gross Pay"];
        const rows = data.map(item =>
            `${item.id},${item.employee},${item.totalHours}h,${item.overTime}h,${item.grossPay}`
        );
        const csvContent = "data:text/csv;charset=utf-8," + headers.concat(rows).join("\n");
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `${filename}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="space-y-6 pb-20">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Reports & Analytics</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Generate, export, and visualize team productivity data.</p>
                </div>
                <div className="flex flex-wrap gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
                    <button
                        onClick={() => setActiveTab('overview')}
                        className={cn("px-4 py-2 text-sm font-medium rounded-lg transition-all", activeTab === 'overview' ? "bg-white text-primary-600 shadow-sm dark:bg-slate-700 dark:text-primary-400" : "text-slate-500 hover:text-slate-700")}
                    >
                        Overview
                    </button>
                    <button
                        onClick={() => setActiveTab('timesheets')}
                        className={cn("px-4 py-2 text-sm font-medium rounded-lg transition-all", activeTab === 'timesheets' ? "bg-white text-primary-600 shadow-sm dark:bg-slate-700 dark:text-primary-400" : "text-slate-500 hover:text-slate-700")}
                    >
                        Timesheets
                    </button>
                    <button
                        onClick={() => setActiveTab('heatmap')}
                        className={cn("px-4 py-2 text-sm font-medium rounded-lg transition-all", activeTab === 'heatmap' ? "bg-white text-primary-600 shadow-sm dark:bg-slate-700 dark:text-primary-400" : "text-slate-500 hover:text-slate-700")}
                    >
                        Heatmap
                    </button>
                </div>
            </div>

            {activeTab === 'overview' && (
                <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <ReportCard
                            title="Daily Time Report"
                            description="Detailed breakdown of hours worked per employee and team for today."
                            icon={Clock}
                        />
                        <ReportCard
                            title="App Usage Analytics"
                            description="Monitor top applications and websites used across the organization."
                            icon={LayoutDashboard}
                        />
                        <ReportCard
                            title="Attendance Summary"
                            description="Monthly attendance logs with punctuality and leave trends."
                            icon={Users}
                        />
                        <ReportCard
                            title="Productivity Trends"
                            description="Visual analysis of efficiency fluctuations over time."
                            icon={Zap}
                        />
                        <ReportCard
                            title="Cost Analysis"
                            description="Project-based budget vs. actual hours spent breakdown."
                            icon={FileText}
                        />
                        <ReportCard
                            title="Compliance Audit"
                            description="System access logs and data privacy monitoring reports."
                            icon={Shield}
                        />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
                            <h3 className="text-lg font-bold mb-6">Team Productivity Overview</h3>
                            <div className="h-[300px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={teamTimeReports}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                        <XAxis dataKey="team" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 600 }} dy={10} />
                                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 600 }} />
                                        <Tooltip
                                            cursor={{ fill: '#f1f5f9' }}
                                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                                        />
                                        <Bar dataKey="productivity" radius={[4, 4, 0, 0]} barSize={40}>
                                            {teamTimeReports.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={['#4f46e5', '#8b5cf6', '#10b981', '#f59e0b'][index % 4]} />
                                            ))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
                            <h3 className="text-lg font-bold mb-6">Top Applications across Teams</h3>
                            <div className="space-y-4">
                                {appUsageDetails.slice(0, 5).map(app => (
                                    <div key={app.name} className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                                                <FileImage size={20} className="text-slate-500" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold">{app.name}</p>
                                                <p className="text-[10px] text-slate-500 uppercase font-bold">{app.category}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-bold">{app.time}</p>
                                            <p className="text-[10px] text-emerald-600 font-bold">{app.trend}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'timesheets' && (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                        <div>
                            <h3 className="text-lg font-bold">Payroll-Ready Timesheets</h3>
                            <p className="text-sm text-slate-500">Period: Feb 01, 2026 - Feb 15, 2026</p>
                        </div>
                        <div className="flex flex-wrap items-center gap-3">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                <input
                                    type="text"
                                    placeholder="Search employee..."
                                    className="h-10 pl-10 pr-4 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:border-primary-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 w-full sm:w-64"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                            <button
                                onClick={() => handleExport(payrollTimesheets, 'all_timesheets')}
                                className="flex items-center gap-2 h-10 px-4 bg-slate-900 dark:bg-white dark:text-slate-900 text-white rounded-xl text-sm font-bold hover:shadow-lg transition-all"
                            >
                                <Download size={18} /> Export All
                            </button>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-slate-100 dark:border-slate-800">
                                    <th className="pb-4 pt-0 text-xs font-bold uppercase tracking-wider text-slate-500">Employee</th>
                                    <th className="pb-4 pt-0 text-xs font-bold uppercase tracking-wider text-slate-500">Scheduled</th>
                                    <th className="pb-4 pt-0 text-xs font-bold uppercase tracking-wider text-slate-500">Actual Hours</th>
                                    <th className="pb-4 pt-0 text-xs font-bold uppercase tracking-wider text-slate-500">Overtime</th>
                                    <th className="pb-4 pt-0 text-xs font-bold uppercase tracking-wider text-slate-500">Estimated Pay</th>
                                    <th className="pb-4 pt-0 text-xs font-bold uppercase tracking-wider text-slate-500 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50 dark:divide-slate-800/50">
                                {payrollTimesheets.filter(row => row.employee.toLowerCase().includes(searchQuery.toLowerCase())).map(row => (
                                    <tr key={row.id} className="group hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                                        <td className="py-4 font-bold text-sm text-slate-900 dark:text-white">{row.employee}</td>
                                        <td className="py-4 text-sm text-slate-500">80.00h</td>
                                        <td className="py-4 text-sm font-bold text-slate-900 dark:text-white">{row.totalHours}h</td>
                                        <td className="py-4 text-sm text-amber-600 font-bold">{row.overTime}h</td>
                                        <td className="py-4 text-sm font-bold text-slate-900 dark:text-white">{row.grossPay}</td>
                                        <td className="py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => handleExport([row], `${row.employee.replace(' ', '_')}_report`)}
                                                    title="Export PDF"
                                                    className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                                                >
                                                    <FileText size={18} />
                                                </button>
                                                <button
                                                    onClick={() => handleExport([row], `${row.employee.replace(' ', '_')}_timesheet`)}
                                                    title="Export Excel"
                                                    className="p-2 text-slate-400 hover:text-emerald-500 transition-colors"
                                                >
                                                    <FileSpreadsheet size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {payrollTimesheets.filter(row => row.employee.toLowerCase().includes(searchQuery.toLowerCase())).length === 0 && (
                                    <tr>
                                        <td colSpan="6" className="py-12 text-center text-slate-400 text-sm">
                                            No timesheets found matching "{searchQuery}"
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {activeTab === 'heatmap' && (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Productivity Heatmap</h3>
                            <p className="text-sm text-slate-500">Identifies peak performance hours across the current team.</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
                                <span>Low</span>
                                <div className="h-3 w-3 rounded-sm bg-amber-100" />
                                <div className="h-3 w-3 rounded-sm bg-emerald-200" />
                                <div className="h-3 w-3 rounded-sm bg-emerald-400" />
                                <div className="h-3 w-3 rounded-sm bg-emerald-600" />
                                <span>High</span>
                            </div>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <div className="min-w-[700px]">
                            <div className="grid grid-cols-[80px_1fr] gap-4">
                                <div className="space-y-2 pt-10">
                                    {heatmapData.map(h => (
                                        <div key={h.hour} className="h-8 flex items-center text-[10px] font-bold text-slate-400 uppercase">
                                            {h.hour}
                                        </div>
                                    ))}
                                </div>
                                <div className="space-y-4">
                                    <div className="grid grid-cols-7 gap-1 flex-1">
                                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                                            <div key={day} className="text-center text-[10px] font-bold text-slate-500 py-2 uppercase">
                                                {day}
                                            </div>
                                        ))}
                                    </div>
                                    <div className="grid grid-cols-7 gap-1">
                                        {heatmapData.map((h, rowIdx) => (
                                            <React.Fragment key={rowIdx}>
                                                <HeatmapCell value={h.Mon} />
                                                <HeatmapCell value={h.Tue} />
                                                <HeatmapCell value={h.Wed} />
                                                <HeatmapCell value={h.Thu} />
                                                <HeatmapCell value={h.Fri} />
                                                <HeatmapCell value={h.Sat} />
                                                <HeatmapCell value={h.Sun} />
                                            </React.Fragment>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 p-4 rounded-xl bg-primary-50 dark:bg-primary-900/10 border border-primary-100 dark:border-primary-900/30 flex items-start gap-3">
                        <Zap className="text-primary-600 mt-1" size={20} />
                        <div>
                            <p className="text-sm font-bold text-primary-900 dark:text-primary-100">Peak Efficiency Found</p>
                            <p className="text-xs text-primary-700 dark:text-primary-300">Your team is most productive on **Tuesdays and Thursdays** between **10:00 AM and 3:00 PM**. Consider scheduling important meetings during these blocks.</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
