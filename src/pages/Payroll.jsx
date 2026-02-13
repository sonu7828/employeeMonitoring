import { DollarSign, FileText, Globe, UserCheck, Download, Clock, CheckCircle2, Timer } from 'lucide-react';
import { payrollTimesheets } from '../data/mockData';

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
    const handleExportHistory = () => {
        const headers = ["ID,Employee,Period,Total Hours,Overtime,Gross Pay,Status"];
        const rows = payrollTimesheets.map(p =>
            `${p.id},${p.employee},${p.period},${p.totalHours}h,${p.overTime}h,${p.grossPay},${p.status}`
        );
        const csvContent = "data:text/csv;charset=utf-8," + headers.concat(rows).join("\n");
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "payroll_history.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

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
                    <button
                        onClick={handleExportHistory}
                        className="flex items-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors"
                    >
                        <Download size={18} /> Export History
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-slate-100 dark:border-slate-800">
                                <th className="pb-4 text-xs font-bold uppercase tracking-wider text-slate-500">Employee</th>
                                <th className="pb-4 text-xs font-bold uppercase tracking-wider text-slate-500">Period</th>
                                <th className="pb-4 text-xs font-bold uppercase tracking-wider text-slate-500">Gross Pay</th>
                                <th className="pb-4 text-xs font-bold uppercase tracking-wider text-slate-500">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50 dark:divide-slate-800/50">
                            {payrollTimesheets.map((row) => (
                                <tr key={row.id}>
                                    <td className="py-4 text-sm font-bold text-slate-900 dark:text-white">{row.employee}</td>
                                    <td className="py-4 text-sm text-slate-500">{row.period}</td>
                                    <td className="py-4 text-sm font-bold">{row.grossPay}</td>
                                    <td className="py-4">
                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold ${row.status === 'Ready'
                                                ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20'
                                                : 'bg-amber-50 text-amber-600 dark:bg-amber-900/20'
                                            }`}>
                                            {row.status === 'Ready' ? <CheckCircle2 size={12} /> : <Timer size={12} />}
                                            {row.status}
                                        </span>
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
