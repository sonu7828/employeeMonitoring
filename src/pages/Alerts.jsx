import React, { useState } from 'react';
import { Bell, UserX, Zap, MapPin, TrendingUp, Settings2, ShieldAlert, Clock, AlertCircle, CheckCircle2 } from 'lucide-react';

const AlertSetting = ({ icon: Icon, title, description, color, checked, onChange, onSettingsClick }) => (
    <div className="flex items-center justify-between p-6 rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 shadow-sm hover:border-primary-100 transition-all">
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
                <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={checked}
                    onChange={onChange}
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></div>
            </label>
            <button
                onClick={onSettingsClick}
                className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                title="Configure Thresholds"
            >
                <Settings2 size={20} />
            </button>
        </div>
    </div>
);

export function Alerts() {
    const [alerts, setAlerts] = useState({
        idle: true,
        unusual: true,
        missed: true,
        geofence: false,
        overtime: true
    });
    const [isSaving, setIsSaving] = useState(false);
    const [showToast, setShowToast] = useState(false);

    const handleToggle = (key) => {
        setAlerts(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const handleSave = () => {
        setIsSaving(true);
        // Simulate API call
        setTimeout(() => {
            setIsSaving(false);
            setShowToast(true);
            setTimeout(() => setShowToast(false), 3000);
        }, 800);
    };

    const handleConfigClick = (title) => {
        alert(`Configuration settings for "${title}" coming soon!`);
    };

    return (
        <div className="space-y-6 relative">
            {/* Toast Notification */}
            {showToast && (
                <div className="fixed top-24 right-8 z-[60] flex items-center gap-3 px-6 py-4 bg-emerald-600 text-white rounded-2xl shadow-2xl animate-in slide-in-from-right-full">
                    <CheckCircle2 size={20} />
                    <span className="font-bold">Settings saved successfully!</span>
                </div>
            )}

            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">Smart Alerts</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Configure real-time notifications for critical employee activity.</p>
                </div>
                <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="px-6 py-2.5 bg-primary-600 text-white rounded-xl font-bold hover:bg-primary-700 transition-all shadow-lg shadow-primary-200 dark:shadow-none disabled:opacity-50 flex items-center gap-2"
                >
                    {isSaving ? (
                        <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : null}
                    {isSaving ? 'Saving...' : 'Save Changes'}
                </button>
            </div>

            <div className="grid gap-4 grid-cols-1">
                <AlertSetting
                    icon={UserX}
                    title="Employee idle too long"
                    checked={alerts.idle}
                    onChange={() => handleToggle('idle')}
                    onSettingsClick={() => handleConfigClick('Employee idle too long')}
                    description="Trigger an alert when a user remains inactive for more than the set threshold."
                    color="bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400"
                />
                <AlertSetting
                    icon={Zap}
                    title="Unusual activity detection"
                    checked={alerts.unusual}
                    onChange={() => handleToggle('unusual')}
                    onSettingsClick={() => handleConfigClick('Unusual activity detection')}
                    description="AI-powered alerts for suspicious patterns in keyboard usage, application switching, or data access."
                    color="bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400"
                />
                <AlertSetting
                    icon={Clock}
                    title="Missed shift alerts"
                    checked={alerts.missed}
                    onChange={() => handleToggle('missed')}
                    onSettingsClick={() => handleConfigClick('Missed shift alerts')}
                    description="Notify managers immediately when an employee fails to clock in according to their schedule."
                    color="bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400"
                />
                <AlertSetting
                    icon={MapPin}
                    title="Geofence violation alerts"
                    checked={alerts.geofence}
                    onChange={() => handleToggle('geofence')}
                    onSettingsClick={() => handleConfigClick('Geofence violation alerts')}
                    description="Alert when an employee enters or leaves a designated work area during project hours."
                    color="bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400"
                />
                <AlertSetting
                    icon={TrendingUp}
                    title="Overtime threshold alerts"
                    checked={alerts.overtime}
                    onChange={() => handleToggle('overtime')}
                    onSettingsClick={() => handleConfigClick('Overtime threshold alerts')}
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
                    <label className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 cursor-pointer group">
                        <input type="checkbox" className="w-5 h-5 text-primary-600 rounded-lg border-slate-300 focus:ring-primary-500 transition-all cursor-pointer" defaultChecked />
                        <span className="text-sm font-bold text-slate-700 dark:text-slate-300 group-hover:text-primary-600 transition-colors">In-app notifications</span>
                    </label>
                    <label className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 cursor-pointer group">
                        <input type="checkbox" className="w-5 h-5 text-primary-600 rounded-lg border-slate-300 focus:ring-primary-500 transition-all cursor-pointer" defaultChecked />
                        <span className="text-sm font-bold text-slate-700 dark:text-slate-300 group-hover:text-primary-600 transition-colors">Email digests</span>
                    </label>
                    <label className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 cursor-pointer group">
                        <input type="checkbox" className="w-5 h-5 text-primary-600 rounded-lg border-slate-300 focus:ring-primary-500 transition-all cursor-pointer" />
                        <span className="text-sm font-bold text-slate-700 dark:text-slate-300 group-hover:text-primary-600 transition-colors">SMS (Urgent alerts only)</span>
                    </label>
                </div>
            </div>
        </div>
    );
}
