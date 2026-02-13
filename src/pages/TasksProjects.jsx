import React, { useState } from 'react';
import {
    Layout,
    CheckSquare,
    Clock,
    BarChart3,
    Target,
    Plus,
    MoreHorizontal,
    Search,
    Filter,
    Calendar,
    ChevronDown,
    Flag,
    Zap,
    Users,
    Trash2,
    Edit2
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { projects, detailedTasks, workLogs, performanceKPIs, projectProductivity } from '../data/mockData';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell,
    PieChart,
    Pie
} from 'recharts';

const cn = (...inputs) => twMerge(clsx(inputs));

const KPICard = ({ title, value, subValue, trend, icon: Icon, color }) => (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between mb-4">
            <div className={cn("p-2.5 rounded-xl", color)}>
                <Icon size={22} />
            </div>
            <div className={cn("text-xs font-bold px-2 py-1 rounded-full", trend >= 0 ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20" : "bg-red-50 text-red-600 dark:bg-red-900/20")}>
                {trend >= 0 ? '+' : ''}{trend}%
            </div>
        </div>
        <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</h3>
        <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">{value}</p>
        <p className="mt-1 text-xs text-slate-400 truncate">{subValue}</p>
    </div>
);

export function TasksProjects() {
    const [activeView, setActiveView] = useState('board'); // board, logs, analytics, kpis
    const [searchQuery, setSearchQuery] = useState('');
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [filterStatus, setFilterStatus] = useState('All');
    const [filterPriority, setFilterPriority] = useState('All');
    const [showAddProjectModal, setShowAddProjectModal] = useState(false);
    const [showLogWorkModal, setShowLogWorkModal] = useState(false);
    const [editingLog, setEditingLog] = useState(null);
    const [activeLogMenu, setActiveLogMenu] = useState(null);
    const [localProjects, setLocalProjects] = useState(projects);
    const [localTasks, setLocalTasks] = useState(detailedTasks);
    const [localWorkLogs, setLocalWorkLogs] = useState(workLogs);

    const handleDeleteLog = (id) => {
        setLocalWorkLogs(localWorkLogs.filter(log => log.id !== id));
        setActiveLogMenu(null);
    };

    const filteredTasks = localTasks.filter(task => {
        const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            task.project.toLowerCase().includes(searchQuery.toLowerCase()) ||
            task.assignee.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesStatus = filterStatus === 'All' || task.status === filterStatus;
        const matchesPriority = filterPriority === 'All' || task.priority === filterPriority;

        return matchesSearch && matchesStatus && matchesPriority;
    });

    const handleAddProject = (newProject) => {
        setLocalProjects([{ ...newProject, id: Date.now(), progress: 0, color: 'bg-primary-500' }, ...localProjects]);
        setShowAddProjectModal(false);
    };

    const handleLogWork = (logData) => {
        if (editingLog) {
            setLocalWorkLogs(localWorkLogs.map(log =>
                log.id === editingLog.id ? { ...log, ...logData } : log
            ));
        } else {
            setLocalWorkLogs([{ ...logData, id: Date.now(), date: new Date().toISOString().split('T')[0], employee: 'You' }, ...localWorkLogs]);
        }
        setShowLogWorkModal(false);
        setEditingLog(null);
    };

    const handleExportRatings = () => {
        const headers = ["Employee,Reliability,Timeliness,Productivity,Overall Score"];
        const rows = performanceKPIs.map(kpi =>
            `${kpi.employee},${kpi.reliability}%,${kpi.timeliness}%,${kpi.productivity}%,${kpi.overall}`
        );
        const csvContent = "data:text/csv;charset=utf-8," + headers.concat(rows).join("\n");
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "performance_ratings.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="space-y-6 pb-20">
            {/* Add Project Modal */}
            {showAddProjectModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
                    <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-2xl border border-slate-200 dark:border-slate-800 animate-in fade-in zoom-in duration-300">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Create New Project</h3>
                            <button onClick={() => setShowAddProjectModal(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                                <Plus size={24} className="rotate-45" />
                            </button>
                        </div>
                        <form onSubmit={(e) => {
                            e.preventDefault();
                            const formData = new FormData(e.target);
                            handleAddProject({
                                name: formData.get('name'),
                                client: formData.get('client'),
                                status: 'On Track'
                            });
                        }} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Project Name</label>
                                <input required name="name" type="text" placeholder="e.g. Website Redesign" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:border-primary-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Client</label>
                                <input required name="client" type="text" placeholder="e.g. Acme Corp" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:border-primary-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
                            </div>
                            <div className="pt-4">
                                <button type="submit" className="w-full py-3 bg-primary-600 text-white rounded-xl font-bold hover:bg-primary-700 transition-all shadow-lg shadow-primary-200 dark:shadow-none">
                                    Create Project
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Log Work Modal */}
            {(showLogWorkModal || editingLog) && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
                    <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-2xl border border-slate-200 dark:border-slate-800 animate-in fade-in zoom-in duration-300">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white">{editingLog ? 'Edit Work Narrative' : 'Log Work Narrative'}</h3>
                            <button onClick={() => { setShowLogWorkModal(false); setEditingLog(null); }} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                                <Plus size={24} className="rotate-45" />
                            </button>
                        </div>
                        <form onSubmit={(e) => {
                            e.preventDefault();
                            const formData = new FormData(e.target);
                            handleLogWork({
                                task: formData.get('task'),
                                duration: formData.get('duration'),
                                description: formData.get('description')
                            });
                        }} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Task</label>
                                <input required name="task" type="text" defaultValue={editingLog?.task} placeholder="e.g. Code Refactoring" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:border-primary-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Duration</label>
                                    <input required name="duration" type="text" defaultValue={editingLog?.duration} placeholder="e.g. 2h 30m" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:border-primary-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Description</label>
                                <textarea required name="description" defaultValue={editingLog?.description} rows="3" placeholder="What did you work on?" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:border-primary-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white resize-none"></textarea>
                            </div>
                            <div className="pt-4">
                                <button type="submit" className="w-full py-3 bg-primary-600 text-white rounded-xl font-bold hover:bg-primary-700 transition-all shadow-lg shadow-primary-200 dark:shadow-none">
                                    {editingLog ? 'Update Entry' : 'Log Activity'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Tasks & Projects</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Manage assignments, track project time, and monitor performance.</p>
                </div>
                <div className="flex flex-wrap gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
                    <button
                        onClick={() => setActiveView('board')}
                        className={cn("px-4 py-2 text-sm font-medium rounded-lg transition-all", activeView === 'board' ? "bg-white text-primary-600 shadow-sm dark:bg-slate-700 dark:text-primary-400" : "text-slate-500 hover:text-slate-700")}
                    >
                        Task Board
                    </button>
                    <button
                        onClick={() => setActiveView('logs')}
                        className={cn("px-4 py-2 text-sm font-medium rounded-lg transition-all", activeView === 'logs' ? "bg-white text-primary-600 shadow-sm dark:bg-slate-700 dark:text-primary-400" : "text-slate-500 hover:text-slate-700")}
                    >
                        Work Logs
                    </button>
                    <button
                        onClick={() => setActiveView('analytics')}
                        className={cn("px-4 py-2 text-sm font-medium rounded-lg transition-all", activeView === 'analytics' ? "bg-white text-primary-600 shadow-sm dark:bg-slate-700 dark:text-primary-400" : "text-slate-500 hover:text-slate-700")}
                    >
                        Project Stats
                    </button>
                    <button
                        onClick={() => setActiveView('kpis')}
                        className={cn("px-4 py-2 text-sm font-medium rounded-lg transition-all", activeView === 'kpis' ? "bg-white text-primary-600 shadow-sm dark:bg-slate-700 dark:text-primary-400" : "text-slate-500 hover:text-slate-700")}
                    >
                        Performance
                    </button>
                </div>
            </div>

            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                <KPICard title="Tasks Completed" value="84" subValue="Across 12 projects" trend={12} icon={CheckSquare} color="bg-primary-50 text-primary-600 dark:bg-primary-900/20" />
                <KPICard title="Billable Hours" value="164.5h" subValue="Expected: 180h" trend={-5} icon={Clock} color="bg-blue-50 text-blue-600 dark:bg-blue-900/20" />
                <KPICard title="Avg Productivity" value="92%" subValue="Last 30 days" trend={4.2} icon={Zap} color="bg-amber-50 text-amber-600 dark:bg-amber-900/20" />
                <KPICard title="Active Milestones" value="08" subValue="02 due this week" trend={0} icon={Target} color="bg-purple-50 text-purple-600 dark:bg-purple-900/20" />
            </div>

            {activeView === 'board' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-6">
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                                <h3 className="text-lg font-bold">Active Assignments</h3>
                                <div className="flex items-center gap-2">
                                    <div className="relative">
                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                        <input
                                            type="text"
                                            placeholder="Filter tasks..."
                                            className="h-9 w-48 pl-9 pr-4 text-xs rounded-lg border border-slate-200 bg-slate-50 focus:border-primary-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                        />
                                    </div>
                                    <div className="relative">
                                        <button
                                            onClick={() => setIsFilterOpen(!isFilterOpen)}
                                            className={cn("h-9 px-3 border border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50 flex items-center gap-2 text-xs font-bold dark:border-slate-700 dark:hover:bg-slate-800", (filterStatus !== 'All' || filterPriority !== 'All') && "border-primary-500 text-primary-600 bg-primary-50")}
                                        >
                                            <Filter size={14} /> Filter
                                        </button>
                                        {isFilterOpen && (
                                            <div className="absolute right-0 top-full mt-2 w-56 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl z-10 animate-in fade-in slide-in-from-top-2">
                                                <div className="space-y-4">
                                                    <div>
                                                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Status</label>
                                                        <div className="flex flex-wrap gap-2">
                                                            {['All', 'In Progress', 'Completed'].map(status => (
                                                                <button
                                                                    key={status}
                                                                    onClick={() => setFilterStatus(status)}
                                                                    className={cn("px-2 py-1 rounded-md text-[10px] font-bold", filterStatus === status ? "bg-primary-600 text-white" : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400")}
                                                                >
                                                                    {status}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Priority</label>
                                                        <div className="flex flex-wrap gap-2">
                                                            {['All', 'High', 'Medium', 'Critical'].map(priority => (
                                                                <button
                                                                    key={priority}
                                                                    onClick={() => setFilterPriority(priority)}
                                                                    className={cn("px-2 py-1 rounded-md text-[10px] font-bold", filterPriority === priority ? "bg-primary-600 text-white" : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400")}
                                                                >
                                                                    {priority}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                                                        <button
                                                            onClick={() => { setFilterStatus('All'); setFilterPriority('All'); setIsFilterOpen(false); }}
                                                            className="text-[10px] font-bold text-slate-400 hover:text-primary-600"
                                                        >
                                                            Reset Filters
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="border-b border-slate-100 dark:border-slate-800">
                                            <th className="pb-4 pt-0 text-xs font-bold uppercase tracking-wider text-slate-500">Task Name</th>
                                            <th className="pb-4 pt-0 text-xs font-bold uppercase tracking-wider text-slate-500">Project</th>
                                            <th className="pb-4 pt-0 text-xs font-bold uppercase tracking-wider text-slate-500">Assignee</th>
                                            <th className="pb-4 pt-0 text-xs font-bold uppercase tracking-wider text-slate-500">Priority</th>
                                            <th className="pb-4 pt-0 text-xs font-bold uppercase tracking-wider text-slate-500">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50 dark:divide-slate-800/50">
                                        {filteredTasks.length > 0 ? filteredTasks.map(task => (
                                            <tr key={task.id} className="group hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                                                <td className="py-4">
                                                    <p className="text-sm font-bold text-slate-900 dark:text-white">{task.title}</p>
                                                    <p className="text-[10px] text-slate-500">Due: {task.dueDate}</p>
                                                </td>
                                                <td className="py-4">
                                                    <button
                                                        onClick={() => setSearchQuery(task.project)}
                                                        className="text-xs font-medium px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                                                    >
                                                        {task.project}
                                                    </button>
                                                </td>
                                                <td className="py-4">
                                                    <div className="flex items-center gap-2">
                                                        <div className="h-6 w-6 rounded-full bg-slate-200 overflow-hidden">
                                                            <img src={`https://i.pravatar.cc/150?u=${task.assignee}`} alt={task.assignee} />
                                                        </div>
                                                        <span className="text-xs font-medium">{task.assignee}</span>
                                                    </div>
                                                </td>
                                                <td className="py-4">
                                                    <span className={cn(
                                                        "text-[10px] font-bold uppercase tracking-tight",
                                                        task.priority === 'High' || task.priority === 'Critical' ? "text-red-500" : "text-amber-500"
                                                    )}>
                                                        {task.priority}
                                                    </span>
                                                </td>
                                                <td className="py-4">
                                                    <span className={cn(
                                                        "px-2 py-1 rounded-lg text-[10px] font-bold",
                                                        task.status === 'Completed' ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20" : "bg-primary-50 text-primary-600 dark:bg-primary-900/20"
                                                    )}>
                                                        {task.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        )) : (
                                            <tr>
                                                <td colSpan="5" className="py-12 text-center text-slate-400 text-sm">
                                                    No assignments found matching your criteria.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
                            <h3 className="text-lg font-bold mb-4">Project Milestones</h3>
                            <div className="space-y-6">
                                {localProjects.map(project => (
                                    <div key={project.id} className="space-y-2">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-sm font-bold">{project.name}</p>
                                                <p className="text-[10px] text-slate-500">{project.client}</p>
                                            </div>
                                            <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded",
                                                project.status === 'On Track' ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
                                            )}>
                                                {project.status}
                                            </span>
                                        </div>
                                        <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                            <div
                                                className={cn("h-full transition-all duration-1000", project.color)}
                                                style={{ width: `${project.progress}%` }}
                                            />
                                        </div>
                                        <div className="flex justify-between text-[10px] font-bold text-slate-400">
                                            <span>Progress</span>
                                            <span>{project.progress}%</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <button
                                onClick={() => setShowAddProjectModal(true)}
                                className="w-full mt-6 flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-800 py-3 text-sm font-bold text-slate-500 hover:border-primary-500 hover:text-primary-600 transition-all"
                            >
                                <Plus size={18} /> Add Project
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {activeView === 'logs' && (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold">Daily Work Narrative</h3>
                        <div className="flex items-center gap-2">
                            <div className="relative">
                                <button
                                    onClick={() => alert('Date filtering feature coming soon!')}
                                    className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800 text-slate-500 transition-colors"
                                >
                                    <Calendar size={18} />
                                </button>
                            </div>
                            <button
                                onClick={() => setShowLogWorkModal(true)}
                                className="px-4 py-2 bg-primary-600 text-white rounded-xl text-sm font-bold hover:bg-primary-700 transition-colors flex items-center gap-2"
                            >
                                <Plus size={16} /> Log Work
                            </button>
                        </div>
                    </div>
                    <div className="space-y-4">
                        {localWorkLogs.map(log => (
                            <div key={log.id} className="flex gap-4 p-4 rounded-2xl border border-slate-50 bg-slate-50/50 dark:border-slate-800/50 dark:bg-slate-800/20 group hover:border-primary-100 dark:hover:border-primary-900 transition-all">
                                <div className="h-12 w-12 rounded-xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 flex flex-col items-center justify-center shadow-sm">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase">{log.date.split('-')[1]}</p>
                                    <p className="text-lg font-bold text-primary-600 leading-tight">{log.date.split('-')[2]}</p>
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center justify-between mb-1">
                                        <h4 className="text-sm font-bold">{log.task}</h4>
                                        <span className="text-xs font-bold text-slate-500">{log.duration}</span>
                                    </div>
                                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{log.description}</p>
                                    <div className="flex items-center gap-2 mt-3 text-[10px] font-bold text-slate-400">
                                        <Users size={12} /> {log.employee}
                                    </div>
                                </div>
                                <div className="relative">
                                    <button
                                        onClick={() => setActiveLogMenu(activeLogMenu === log.id ? null : log.id)}
                                        className={cn("self-start p-1.5 rounded-lg transition-colors", activeLogMenu === log.id ? "bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white" : "text-slate-400 hover:text-slate-600")}
                                    >
                                        <MoreHorizontal size={18} />
                                    </button>

                                    {activeLogMenu === log.id && (
                                        <>
                                            <div className="fixed inset-0 z-10" onClick={() => setActiveLogMenu(null)} />
                                            <div className="absolute right-0 top-full mt-1 w-32 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl z-20 py-1 overflow-hidden animate-in fade-in slide-in-from-top-1">
                                                <button
                                                    onClick={() => { setEditingLog(log); setActiveLogMenu(null); }}
                                                    className="w-full px-4 py-2 text-left text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2"
                                                >
                                                    <Edit2 size={12} /> Edit
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteLog(log.id)}
                                                    className="w-full px-4 py-2 text-left text-xs font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 flex items-center gap-2"
                                                >
                                                    <Trash2 size={12} /> Delete
                                                </button>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {activeView === 'analytics' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                        <h3 className="text-lg font-bold mb-6">Productivity by Project</h3>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={projectProductivity}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 600 }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 600 }} />
                                    <Tooltip
                                        cursor={{ fill: '#f1f5f9' }}
                                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                                    />
                                    <Bar dataKey="productivityScore" radius={[4, 4, 0, 0]} barSize={40}>
                                        {projectProductivity.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={['#4f46e5', '#8b5cf6', '#10b981'][index % 3]} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                        <h3 className="text-lg font-bold mb-6">Billable Time Distribution</h3>
                        <div className="h-[300px] w-full flex items-center justify-center">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={projectProductivity}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="timeSpent"
                                    >
                                        {projectProductivity.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={['#4f46e5', '#8b5cf6', '#10b981'][index % 3]} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="mt-4 flex flex-wrap justify-center gap-6">
                            {projectProductivity.map((p, i) => (
                                <div key={i} className="flex items-center gap-2">
                                    <div className={cn("h-3 w-3 rounded-full", ['bg-indigo-600', 'bg-purple-500', 'bg-emerald-500'][i])} />
                                    <span className="text-xs font-bold text-slate-500">{p.name} ({p.timeSpent}h)</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {activeView === 'kpis' && (
                <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden dark:border-slate-800 dark:bg-slate-900">
                    <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                        <h3 className="text-lg font-bold">Employee Performance KPIs</h3>
                        <button
                            onClick={handleExportRatings}
                            className="flex items-center gap-2 text-primary-600 text-sm font-bold hover:underline"
                        >
                            Export Ratings <ChevronDown size={14} />
                        </button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50 dark:bg-slate-800/50">
                                <tr>
                                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Employee</th>
                                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 text-center">Reliability</th>
                                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 text-center">Timeliness</th>
                                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 text-center">Productivity</th>
                                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 text-center">Score</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                {performanceKPIs.map(kpi => (
                                    <tr key={kpi.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="h-8 w-8 rounded-full bg-slate-100 overflow-hidden">
                                                    <img src={`https://i.pravatar.cc/150?u=${kpi.employee}`} alt={kpi.employee} />
                                                </div>
                                                <span className="text-sm font-bold leading-none">{kpi.employee}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className="text-sm font-medium">{kpi.reliability}%</span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className="text-sm font-medium">{kpi.timeliness}%</span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className="text-sm font-medium">{kpi.productivity}%</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-center gap-3">
                                                <div className="flex-1 max-w-[100px] h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                                    <div className="h-full bg-indigo-500" style={{ width: `${kpi.overall}%` }} />
                                                </div>
                                                <span className="text-sm font-bold text-indigo-600">{kpi.overall}</span>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}
