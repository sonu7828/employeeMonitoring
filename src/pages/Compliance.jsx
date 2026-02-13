import { Shield, Lock, Fingerprint, FileCheck, ClipboardList, ShieldCheck, Search, Download } from 'lucide-react';

const ComplianceCard = ({ icon: Icon, title, description, badge }) => (
    <div className="flex flex-col p-6 rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 shadow-sm">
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
        <button className="flex items-center justify-between group text-sm font-semibold text-primary-600">
            Configure Settings
            <Lock size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
        </button>
    </div>
);

export function Compliance() {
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
                />
                <ComplianceCard
                    icon={Lock}
                    title="Data encryption"
                    description="Enterprise-grade AES-256 encryption for all stored screenshots, logs, and sensitive employee data."
                    badge="Encrypted"
                />
                <ComplianceCard
                    icon={Shield}
                    title="GDPR compliance settings"
                    description="Configure data retention policies, right-to-be-forgotten requests, and region-specific privacy controls."
                    badge="Compliant"
                />
                <ComplianceCard
                    icon={FileCheck}
                    title="Employee consent forms"
                    description="Manage digital consent signatures and privacy disclosure agreements for all monitored staff."
                />
                <ComplianceCard
                    icon={ClipboardList}
                    title="Audit logs"
                    description="Comprehensive tracking of all system access and administrative actions for security auditing."
                />
                <ComplianceCard
                    icon={Fingerprint}
                    title="Two-factor authentication"
                    description="Enforce 2FA for all administrative accounts to prevent unauthorized access to sensitive data."
                />
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between border-b border-slate-100 p-6 dark:border-slate-800">
                    <h3 className="text-lg font-bold">Recent System Audit</h3>
                    <div className="flex gap-2">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <input
                                type="text"
                                placeholder="Search logs..."
                                className="pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-lg text-sm w-64 focus:ring-2 focus:ring-primary-500"
                            />
                        </div>
                        <button className="p-2 rounded-lg border border-slate-200 dark:border-slate-800">
                            <Download size={20} className="text-slate-500" />
                        </button>
                    </div>
                </div>
                <div className="p-12 text-center">
                    <p className="text-sm text-slate-500">No security incidents detected. System is running securely.</p>
                </div>
            </div>
        </div>
    );
}
