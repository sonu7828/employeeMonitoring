import React, { useState } from 'react';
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
    Search,
    X,
    Save,
    CheckCircle2
} from 'lucide-react';

const SettingItem = ({ icon: Icon, title, description, badge, onClick }) => (
    <div
        onClick={() => onClick(title)}
        className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl hover:border-primary-500 transition-all cursor-pointer group hover:shadow-md"
    >
        <div className="flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-500 group-hover:bg-primary-50 group-hover:text-primary-600 transition-colors">
                <Icon size={20} />
            </div>
            <div>
                <h4 className="text-sm font-bold dark:text-white">{title}</h4>
                <p className="text-xs text-slate-500">{description}</p>
            </div>
        </div>
        <div className="flex items-center gap-3">
            {badge && <span className="rounded-full bg-primary-50 px-2 py-0.5 text-[10px] font-bold text-primary-600 uppercase">{badge}</span>}
            <ChevronRight size={18} className="text-slate-300 group-hover:text-primary-400 transform group-hover:translate-x-1 transition-all" />
        </div>
    </div>
);

export function Settings() {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeModal, setActiveModal] = useState(null);
    const [showSaveToast, setShowSaveToast] = useState(false);

    const organizationSettings = [
        { icon: Building, title: "Company Profile", description: "Name, logo, and physical address" },
        { icon: Shield, title: "Role-Based Access", description: "Manage permissions and user roles", badge: "Admin" },
        { icon: CreditCard, title: "Subscription & Billing", description: "Manage plans and payment methods" },
        { icon: Globe, title: "Integrations", description: "Connect QuickBooks, Xero, Slack..." },
    ];

    const monitoringSettings = [
        { icon: Monitor, title: "Global Policy", description: "Screenshot frequency and idle timeout" },
        { icon: Lock, title: "Privacy Settings", description: "Data retention and blur controls" },
        { icon: Globe, title: "Geofencing", description: "Location tracking boundaries" },
        { icon: Bell, title: "Alert Thresholds", description: "When to trigger productivity alerts" },
    ];

    const personalSettings = [
        { icon: User, title: "My Profile", description: "Avatar, name, and contact info" },
        { icon: Bell, title: "Notifications", description: "Email and push notification alerts" },
        { icon: MessageSquare, title: "Support & Help", description: "Contact support and view documentation" },
    ];

    const filterItems = (items) => items.filter(item =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleSave = () => {
        setActiveModal(null);
        setShowSaveToast(true);
        setTimeout(() => setShowSaveToast(false), 3000);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 relative">
            {showSaveToast && (
                <div className="fixed top-24 right-8 z-[60] flex items-center gap-3 px-6 py-4 bg-emerald-600 text-white rounded-2xl shadow-2xl animate-in slide-in-from-right-full">
                    <CheckCircle2 size={20} />
                    <span className="font-bold">Settings updated successfully!</span>
                </div>
            )}

            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Settings</h1>
                <p className="text-slate-500 dark:text-slate-400">Configure your organization and personal preferences.</p>
            </div>

            <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search settings..."
                    className="w-full rounded-2xl border border-slate-200 bg-white px-12 py-3 text-sm focus:border-primary-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900 shadow-sm transition-all focus:ring-2 focus:ring-primary-500/20"
                />
            </div>

            <div className="grid gap-8 md:grid-cols-2">
                <section className="space-y-4">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-2">Organization</h3>
                    <div className="space-y-3">
                        {filterItems(organizationSettings).map((item, idx) => (
                            <SettingItem key={idx} {...item} onClick={setActiveModal} />
                        ))}
                    </div>
                </section>

                <section className="space-y-4">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-2">Monitoring Controls</h3>
                    <div className="space-y-3">
                        {filterItems(monitoringSettings).map((item, idx) => (
                            <SettingItem key={idx} {...item} onClick={setActiveModal} />
                        ))}
                    </div>
                </section>

                <section className="space-y-4">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-2">Personal Settings</h3>
                    <div className="space-y-3">
                        {filterItems(personalSettings).map((item, idx) => (
                            <SettingItem key={idx} {...item} onClick={setActiveModal} />
                        ))}
                    </div>
                </section>

                <div className="rounded-2xl bg-gradient-to-br from-primary-600 to-indigo-700 p-6 text-white overflow-hidden relative shadow-xl shadow-primary-100 dark:shadow-none">
                    <div className="relative z-10">
<<<<<<< HEAD
                        <h3 className="text-xl font-black tracking-tight mb-2 uppercase">EMPLOYEE MANAGEMENT PRO</h3>
                        <p className="text-sm opacity-90 mb-6">Upgrade to unlock advanced AI analytics and 24/7 priority support.</p>
                        <button className="w-full rounded-xl bg-white py-3 text-sm font-bold text-primary-600 hover:bg-slate-50 transition-colors">Upgrade Now</button>
=======
                        <h3 className="text-lg font-bold mb-2">GuardEye Pro</h3>
                        <p className="text-sm opacity-90 mb-6">Upgrade to unlock advanced AI analytics, unlimited history, and 24/7 priority support.</p>
                        <button
                            onClick={() => alert('Redirecting to secure payment portal...')}
                            className="w-full rounded-xl bg-white py-3 text-sm font-bold text-primary-600 hover:bg-slate-50 transition-all transform active:scale-95 shadow-lg group"
                        >
                            Upgrade Now <ChevronRight size={16} className="inline ml-1 group-hover:translate-x-1 transition-transform" />
                        </button>
>>>>>>> 5ba655e480863e4a59432d26f5a6a4a4a9aa744b
                    </div>
                    <SettingsIcon size={120} className="absolute -bottom-10 -right-10 opacity-10 rotate-12" />
                </div>
            </div>

            {/* Simulated Settings Modal */}
            {activeModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm transition-all overflow-y-auto">
                    <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in duration-300">
                        <div className="flex h-16 items-center justify-between border-b border-slate-100 px-8 dark:border-slate-800">
                            <h3 className="text-lg font-bold">{activeModal}</h3>
                            <button onClick={() => setActiveModal(null)} className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="p-8 space-y-6">
                            {activeModal === 'Company Profile' && (
                                <div className="space-y-4">
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="h-16 w-16 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-slate-400 border-2 border-dashed border-slate-200">
                                            <Building size={32} />
                                        </div>
                                        <button className="text-sm font-bold text-primary-600">Change Logo</button>
                                    </div>
                                    <div>
                                        <label className="text-xs font-bold text-slate-500 uppercase block mb-2">Legal Company Name</label>
                                        <input type="text" defaultValue="Shoppeal Tech Private Limited" className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm dark:bg-slate-800 dark:border-slate-700" />
                                    </div>
                                    <div>
                                        <label className="text-xs font-bold text-slate-500 uppercase block mb-2">Business Address</label>
                                        <textarea rows="2" defaultValue="123 Tech Park, Innovation Valley, CA 94043" className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm dark:bg-slate-800 dark:border-slate-700 resize-none" />
                                    </div>
                                </div>
                            )}

                            {activeModal === 'Global Policy' && (
                                <div className="space-y-6">
                                    <div className="space-y-4 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl">
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm font-bold">Screenshot Frequency</span>
                                            <span className="text-xs font-bold text-primary-600">Every 10 mins</span>
                                        </div>
                                        <input type="range" className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary-600" />
                                    </div>
                                    <div className="space-y-4 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl">
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm font-bold">Idle Timeout</span>
                                            <span className="text-xs font-bold text-primary-600">5 minutes</span>
                                        </div>
                                        <input type="range" className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary-600" />
                                    </div>
                                </div>
                            )}

                            {activeModal === 'Notifications' && (
                                <div className="space-y-4">
                                    {['Email Digests', 'Desk Notifications', 'Urgent Alerts'].map(notif => (
                                        <div key={notif} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                                            <span className="text-sm font-medium">{notif}</span>
                                            <input type="checkbox" defaultChecked className="w-5 h-5 text-primary-600 rounded cursor-pointer" />
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Default Fallback for other settings */}
                            {['Company Profile', 'Global Policy', 'Notifications'].indexOf(activeModal) === -1 && (
                                <div className="py-12 text-center space-y-3">
                                    <div className="mx-auto h-12 w-12 rounded-full bg-slate-50 flex items-center justify-center text-slate-400">
                                        <Lock size={24} />
                                    </div>
                                    <p className="text-sm text-slate-500 font-medium">Detailed configuration for "{activeModal}" <br /> will be available in the next system update.</p>
                                </div>
                            )}

                            <div className="pt-4 flex gap-3">
                                <button
                                    onClick={() => setActiveModal(null)}
                                    className="flex-1 rounded-xl border border-slate-200 py-3 text-sm font-bold hover:bg-slate-50 transition-colors"
                                >
                                    Discard
                                </button>
                                <button
                                    onClick={handleSave}
                                    className="flex-1 rounded-xl bg-primary-600 py-3 text-sm font-bold text-white hover:bg-primary-700 transition-all flex items-center justify-center gap-2"
                                >
                                    <Save size={16} /> Save Changes
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
