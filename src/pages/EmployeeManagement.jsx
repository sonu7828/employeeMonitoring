import React, { useState } from 'react';
import {
    Search,
    Filter,
    Plus,
    MoreVertical,
    Mail,
    Phone,
    MapPin,
    Shield,
    Calendar,
    ChevronRight,
    X
} from 'lucide-react';
import { employees } from '../data/mockData';

const EmployeeRow = ({ employee, onSelect }) => (
    <tr
        className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition-colors"
        onClick={() => onSelect(employee)}
    >
        <td className="px-6 py-4">
            <div className="flex items-center gap-3">
                <div className="h-10 w-10 shrink-0 rounded-full border border-slate-200 p-0.5 dark:border-slate-700">
                    <img src={employee.avatar} className="h-full w-full rounded-full object-cover" alt="" />
                </div>
                <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white truncate max-w-[120px] md:max-w-none">{employee.name}</p>
                    <p className="text-xs text-slate-500 truncate max-w-[120px] md:max-w-none">{employee.role}</p>
                </div>
            </div>
        </td>
        <td className="px-6 py-4 hidden sm:table-cell">
            <span className="text-sm text-slate-600 dark:text-slate-400 font-medium">{employee.department}</span>
        </td>
        <td className="px-6 py-4">
            <div className="flex items-center gap-1.5">
                <div className={`h-2 w-2 rounded-full ${employee.status === 'online' ? 'bg-emerald-500' :
                    employee.status === 'idle' ? 'bg-amber-500' : 'bg-slate-300'
                    }`}></div>
                <span className="text-xs font-semibold uppercase tracking-tighter text-slate-500">{employee.status}</span>
            </div>
        </td>
        <td className="px-6 py-4 hidden md:table-cell">
            <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                    <div key={i} className="h-6 w-6 rounded-full border-2 border-white bg-slate-100 p-0.5 dark:border-slate-900 border-none">
                        <Shield size={12} className="text-slate-400" />
                    </div>
                ))}
            </div>
        </td>
        <td className="px-6 py-4 text-right">
            <button className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800">
                <ChevronRight size={18} />
            </button>
        </td>
    </tr>
);

export function EmployeeManagement() {
    const [selectedEmployee, setSelectedEmployee] = useState(null);

    return (
        <div className="relative space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Employees</h1>
                    <p className="text-slate-500 dark:text-slate-400">Manage your team and their monitoring permissions.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium dark:bg-slate-900 dark:border-slate-800">
                        <Filter size={18} /> Filters
                    </button>
                    <button className="flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">
                        <Plus size={18} /> Add Employee
                    </button>
                </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
                <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                    <div className="relative max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search by name, role, or team..."
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-2.5 text-sm focus:border-primary-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
                        />
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50/50 dark:bg-slate-800/30">
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-400">Employee</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-400">Department</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-400">Status</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-400">Access</th>
                                <th className="px-6 py-4 uppercase tracking-wider text-slate-400"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {employees.concat(employees).map((emp, i) => (
                                <EmployeeRow key={`${emp.id}-${i}`} employee={emp} onSelect={setSelectedEmployee} />
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Profile Drawer Overlay */}
            {selectedEmployee && (
                <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-sm">
                    <div className="w-full max-w-md h-full bg-white dark:bg-slate-900 shadow-2xl animate-in slide-in-from-right duration-300">
                        <div className="flex h-16 items-center justify-between border-b border-slate-100 px-6 dark:border-slate-800">
                            <h3 className="text-lg font-bold">Employee Profile</h3>
                            <button onClick={() => setSelectedEmployee(null)} className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="overflow-y-auto p-6 h-[calc(100vh-64px)] scrollbar-thin">
                            <div className="flex flex-col items-center text-center">
                                <div className="h-24 w-24 rounded-full ring-4 ring-primary-50 p-1 mb-4">
                                    <img src={selectedEmployee.avatar} className="h-full w-full rounded-full object-cover" alt="" />
                                </div>
                                <h4 className="text-xl font-bold">{selectedEmployee.name}</h4>
                                <p className="text-sm font-medium text-primary-600">{selectedEmployee.role}</p>
                                <div className="mt-2 flex gap-2">
                                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600 dark:bg-slate-800">{selectedEmployee.department}</span>
                                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600 dark:bg-slate-800">ID: #4052</span>
                                </div>
                            </div>

                            <div className="mt-8 space-y-6">
                                <div className="space-y-3">
                                    <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Contact Information</h5>
                                    <div className="space-y-3">
                                        <div className="flex items-center gap-3 text-sm">
                                            <Mail size={16} className="text-slate-400" />
                                            <span>{selectedEmployee.name.toLowerCase().replace(' ', '.')}@shoppeal.tech</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-sm">
                                            <Phone size={16} className="text-slate-400" />
                                            <span>+1 (555) 000-0000</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-sm">
                                            <MapPin size={16} className="text-slate-400" />
                                            <span>New York, USA</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Monitoring Policy</h5>
                                    <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm font-medium">Screenshots</span>
                                            <div className="h-4 w-8 rounded-full bg-primary-600 relative">
                                                <div className="absolute right-0.5 top-0.5 h-3 w-3 bg-white rounded-full"></div>
                                            </div>
                                        </div>
                                        <div className="mt-4 flex items-center justify-between">
                                            <span className="text-sm font-medium">App/Web Usage</span>
                                            <div className="h-4 w-8 rounded-full bg-primary-600 relative">
                                                <div className="absolute right-0.5 top-0.5 h-3 w-3 bg-white rounded-full"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 grid grid-cols-2 gap-3">
                                <button className="rounded-lg border border-slate-200 py-2.5 text-sm font-bold dark:border-slate-800">Edit Details</button>
                                <button className="rounded-lg bg-red-50 py-2.5 text-sm font-bold text-red-600 hover:bg-red-100 dark:bg-red-900/20">Deactivate</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
