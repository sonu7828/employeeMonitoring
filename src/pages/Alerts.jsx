import React from 'react';
import { Bell, UserX, Zap, MapPin, TrendingUp, Settings2, ShieldAlert, Clock, AlertCircle } from 'lucide-react';

const AlertSetting = ({ icon: Icon, title, description, color }) => (
    <div className="flex items-center justify-between p-6 rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 shadow-sm">
        <div className="flex items-center gap-4">
            <div className={`p-3 rounded-xl ${color}`}>
                <Icon size={24} />
            </div>
            <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">{title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">{description}</p>
            </div>
        </div>
        <div className="flex items-center gap-3">
            <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></div>
            </label>
            <button className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                <Settings2 size={20} />
            </button>
        </div>
    </div>
);

export function Alerts() {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">Smart Alerts</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Configure real-time notifications for critical employee activity.</p>
                </div>
                <button className="px-4 py-2 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                    Save Changes
                </button>
            </div>

            <div className="grid gap-4 grid-cols-1">
                <AlertSetting
                    icon={UserX}
                    title="Employee idle too long"
                    description="Trigger an alert when a user remains inactive for more than the set threshold."
                    color="bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400"
                />
                <AlertSetting
                    icon={Zap}
                    title="Unusual activity detection"
                    description="AI-powered alerts for suspicious patterns in keyboard usage, application switching, or data access."
                    color="bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400"
                />
                <AlertSetting
                    icon={Clock}
                    title="Missed shift alerts"
                    description="Notify managers immediately when an employee fails to clock in according to their schedule."
                    color="bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400"
                />
                <AlertSetting
                    icon={MapPin}
                    title="Geofence violation alerts"
                    description="Alert when an employee enters or leaves a designated work area during project hours."
                    color="bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400"
                />
                <AlertSetting
                    icon={TrendingUp}
                    title="Overtime threshold alerts"
                    description="Receive notifications when an employee approaches their daily or weekly maximum hours."
                    color="bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400"
                />
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <ShieldAlert size={20} className="text-primary-600" />
                    Global Notification Settings
                </h2>
                <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                    <label className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 cursor-pointer">
                        <input type="checkbox" className="w-4 h-4 text-primary-600 rounded" defaultChecked />
                        <span className="text-sm font-medium">In-app notifications</span>
                    </label>
                    <label className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 cursor-pointer">
                        <input type="checkbox" className="w-4 h-4 text-primary-600 rounded" defaultChecked />
                        <span className="text-sm font-medium">Email digests</span>
                    </label>
                    <label className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 cursor-pointer">
                        <input type="checkbox" className="w-4 h-4 text-primary-600 rounded" />
                        <span className="text-sm font-medium">SMS (Urgent alerts only)</span>
                    </label>
                </div>
            </div>
        </div>
    );
}
