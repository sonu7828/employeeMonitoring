import React, { useState } from 'react';
import { Shield, Lock, Fingerprint, FileCheck, ClipboardList, ShieldCheck, Search, Download, CheckCircle2, AlertTriangle, Info } from 'lucide-react';

const auditLogs = [
    { id: 1, action: 'User Login', user: 'admin@shoppeal.tech', ip: '192.168.1.1', time: '2 mins ago', status: 'Success' },
    { id: 2, action: 'Access Sensitive Document', user: 'manager_01', ip: '192.168.1.45', time: '15 mins ago', status: 'Warning' },
    { id: 3, action: 'Updated Monitoring Policy', user: 'admin@shoppeal.tech', ip: '192.168.1.1', time: '1 hour ago', status: 'Success' },
    { id: 4, action: 'Bulk Export Attempt', user: 'employee_test', ip: '45.12.89.2', time: '3 hours ago', status: 'Denied' },
    { id: 5, action: 'System Backup Complete', user: 'System', ip: 'Local', time: '5 hours ago', status: 'Success' },
];

const ComplianceCard = ({ icon: Icon, title, description, badge, onSettingClick }) => (
    <div className="flex flex-col p-6 rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 shadow-sm hover:border-primary-100 transition-all">
        <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                <Icon size={24} />
            </div>
            {badge && (
                <span className="px-2 py-1 rounded-md bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 text-[10px] font-bold uppercase tracking-wider">
                    {badge}
                </span>
            )}
        </div>
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{title}</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 flex-grow">{description}</p>
        <button
            onClick={() => onSettingClick(title)}
            className="flex items-center justify-between group text-sm font-bold text-primary-600 hover:text-primary-700 transition-colors"
        >
            Configure Settings
            <Lock size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
        </button>
    </div>
);

export function Compliance() {
    const [searchQuery, setSearchQuery] = useState('');

    const handleConfig = (title) => {
        alert(`Initializing secure configuration portal for: ${title}`);
    };

    const handleExportLogs = () => {
        const headers = ["ID,Action,User,IP Address,Time,Status"];
        const rows = auditLogs.map(log =>
            `${log.id},${log.action},${log.user},${log.ip},${log.time},${log.status}`
        );
        const csvContent = "data:text/csv;charset=utf-8," + headers.concat(rows).join("\n");
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "system_audit_logs.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const filteredLogs = auditLogs.filter(log =>
        log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.status.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">Security & Compliance</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">Manage data privacy, access controls, and regulatory requirements.</p>
            </div>

            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                <ComplianceCard
                    icon={ShieldCheck}
                    title="Role-based access control"
                    description="Assign specific permissions to Admin, Manager, and Employee roles to ensure data integrity."
                    badge="Active"
                    onSettingClick={handleConfig}
                />
                <ComplianceCard
                    icon={Lock}
                    title="Data encryption"
                    description="Enterprise-grade AES-256 encryption for all stored screenshots, logs, and sensitive employee data."
                    badge="Encrypted"
                    onSettingClick={handleConfig}
                />
                <ComplianceCard
                    icon={Shield}
                    title="GDPR compliance settings"
                    description="Configure data retention policies, right-to-be-forgotten requests, and region-specific privacy controls."
                    badge="Compliant"
                    onSettingClick={handleConfig}
                />
                <ComplianceCard
                    icon={FileCheck}
                    title="Employee consent forms"
                    description="Manage digital consent signatures and privacy disclosure agreements for all monitored staff."
                    onSettingClick={handleConfig}
                />
                <ComplianceCard
                    icon={ClipboardList}
                    title="Audit logs"
                    description="Comprehensive tracking of all system access and administrative actions for security auditing."
                    onSettingClick={handleConfig}
                />
                <ComplianceCard
                    icon={Fingerprint}
                    title="Two-factor authentication"
                    description="Enforce 2FA for all administrative accounts to prevent unauthorized access to sensitive data."
                    onSettingClick={handleConfig}
                />
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 p-6 dark:border-slate-800 gap-4">
                    <h3 className="text-lg font-bold">Recent System Audit</h3>
                    <div className="flex gap-2">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <input
                                type="text"
                                placeholder="Search logs..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm w-full sm:w-64 focus:ring-2 focus:ring-primary-500 focus:outline-none transition-all"
                            />
                        </div>
                        <button
                            onClick={handleExportLogs}
                            title="Export Audit Logs"
                            className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                        >
                            <Download size={20} className="text-slate-500" />
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50/50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
                            <tr>
                                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-500">Action Type</th>
                                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-500">User Context</th>
                                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-500">IP Address</th>
                                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-500">Timestamp</th>
                                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-500">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {filteredLogs.map(log => (
                                <tr key={log.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                                    <td className="px-6 py-4 text-sm font-bold">{log.action}</td>
                                    <td className="px-6 py-4 text-sm text-slate-500">{log.user}</td>
                                    <td className="px-6 py-4 text-sm font-mono text-slate-400">{log.ip}</td>
                                    <td className="px-6 py-4 text-sm text-slate-400">{log.time}</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold ${log.status === 'Success' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20' :
                                                log.status === 'Warning' ? 'bg-amber-50 text-amber-600 dark:bg-amber-900/20' :
                                                    'bg-red-50 text-red-600 dark:bg-red-900/20'
                                            }`}>
                                            {log.status === 'Success' ? <CheckCircle2 size={12} /> :
                                                log.status === 'Warning' ? <AlertTriangle size={12} /> :
                                                    <Info size={12} />}
                                            {log.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                            {filteredLogs.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center text-slate-400 text-sm italic">
                                        No audit entries found matching your search query.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
