import { DollarSign, FileText, Globe, UserCheck, Download, Clock } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description }) => (
    <div className="flex items-start gap-4 p-6 rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 shadow-sm">
        <div className="p-3 rounded-xl bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400">
            <Icon size={24} />
        </div>
        <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">{title}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">{description}</p>
        </div>
    </div>
);

export function Payroll() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">Payroll Management</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">Manage wages, billing, and financial integrations.</p>
            </div>

            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                <FeatureCard
                    icon={DollarSign}
                    title="Payroll calculation automation"
                    description="Automatically calculate gross pay, deductions, and net pay based on tracked hours and tax rules."
                />
                <FeatureCard
                    icon={Clock}
                    title="Hourly wage rules"
                    description="Define custom hourly rates for different employees, projects, or shifts with overtime logic."
                />
                <FeatureCard
                    icon={FileText}
                    title="Client billing reports"
                    description="Generate detailed reports for clients showing billable hours and expenses per project."
                />
                <FeatureCard
                    icon={Globe}
                    title="Integration with QuickBooks, Xero, Paychex"
                    description="Sync your payroll data seamlessly with leading accounting and payroll software."
                />
                <FeatureCard
                    icon={UserCheck}
                    title="Invoice generation for contract workers"
                    description="Automatically create and send professional invoices for your 1099 or freelance staff."
                />
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-bold">Recent Payroll Runs</h2>
                    <button className="flex items-center gap-2 text-sm font-semibold text-primary-600">
                        <Download size={18} /> Export History
                    </button>
                </div>
                <div className="text-center py-12 border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-xl">
                    <p className="text-slate-500">No payroll history available yet. Run your first payroll to see data here.</p>
                </div>
            </div>
        </div>
    );
}
