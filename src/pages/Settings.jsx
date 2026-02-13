import React from 'react';
import {
    Settings as SettingsIcon,
    User,
    Bell,
    Lock,
    Monitor,
    Building,
    CreditCard,
    Shield,
    Globe,
    MessageSquare,
    ChevronRight,
    Search
} from 'lucide-react';

const SettingItem = ({ icon: Icon, title, description, badge }) => (
    <div className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl hover:border-primary-500 transition-colors cursor-pointer group">
        <div className="flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-500 group-hover:bg-primary-50 group-hover:text-primary-600">
                <Icon size={20} />
            </div>
            <div>
                <h4 className="text-sm font-bold dark:text-white">{title}</h4>
                <p className="text-xs text-slate-500">{description}</p>
            </div>
        </div>
        <div className="flex items-center gap-3">
            {badge && <span className="rounded-full bg-primary-50 px-2 py-0.5 text-[10px] font-bold text-primary-600 uppercase">{badge}</span>}
            <ChevronRight size={18} className="text-slate-300" />
        </div>
    </div>
);

export function Settings() {
    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Settings</h1>
                <p className="text-slate-500 dark:text-slate-400">Configure your organization and personal preferences.</p>
            </div>

            <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                    type="text"
                    placeholder="Search settings..."
                    className="w-full rounded-2xl border border-slate-200 bg-white px-12 py-3 text-sm focus:border-primary-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900"
                />
            </div>

            <div className="grid gap-8 md:grid-cols-2">
                <section className="space-y-4">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-2">Organization</h3>
                    <div className="space-y-3">
                        <SettingItem icon={Building} title="Company Profile" description="Name, logo, and physical address" />
                        <SettingItem icon={Shield} title="Role-Based Access" description="Manage permissions and user roles" badge="Admin" />
                        <SettingItem icon={CreditCard} title="Subscription & Billing" description="Manage plans and payment methods" />
                        <SettingItem icon={Globe} title="Integrations" description="Connect QuickBooks, Xero, Slack..." />
                    </div>
                </section>

                <section className="space-y-4">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-2">Monitoring Controls</h3>
                    <div className="space-y-3">
                        <SettingItem icon={Monitor} title="Global Policy" description="Screenshot frequency and idle timeout" />
                        <SettingItem icon={Lock} title="Privacy Settings" description="Data retention and blur controls" />
                        <SettingItem icon={Globe} title="Geofencing" description="Location tracking boundaries" />
                        <SettingItem icon={Bell} title="Alert Thresholds" description="When to trigger productivity alerts" />
                    </div>
                </section>

                <section className="space-y-4">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-2">Personal Settings</h3>
                    <div className="space-y-3">
                        <SettingItem icon={User} title="My Profile" description="Avatar, name, and contact info" />
                        <SettingItem icon={Bell} title="Notifications" description="Email and push notification alerts" />
                        <SettingItem icon={MessageSquare} title="Support & Help" description="Contact support and view documentation" />
                    </div>
                </section>

                <div className="rounded-2xl bg-primary-600 p-6 text-white overflow-hidden relative">
                    <div className="relative z-10">
                        <h3 className="text-xl font-black tracking-tight mb-2 uppercase">EMPLOYEE MANAGEMENT PRO</h3>
                        <p className="text-sm opacity-90 mb-6">Upgrade to unlock advanced AI analytics and 24/7 priority support.</p>
                        <button className="w-full rounded-xl bg-white py-3 text-sm font-bold text-primary-600 hover:bg-slate-50 transition-colors">Upgrade Now</button>
                    </div>
                    <SettingsIcon size={120} className="absolute -bottom-10 -right-10 opacity-10 rotate-12" />
                </div>
            </div>
        </div>
    );
}
