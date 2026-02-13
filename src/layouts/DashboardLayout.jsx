import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

export function DashboardLayout({ children }) {
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
            <div className={`fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm transition-opacity lg:hidden ${mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
                }`} onClick={() => setMobileOpen(false)} />

            <div className={`fixed inset-y-0 left-0 z-50 transition-transform lg:static lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"
                }`}>
                <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} onMobileClose={() => setMobileOpen(false)} />
            </div>

            <div
                className={`flex flex-col min-h-screen transition-all duration-300 ${collapsed ? "lg:pl-20" : "lg:pl-64"
                    }`}
            >
                <Header onMenuClick={() => setMobileOpen(true)} />
                <main className="flex-1 p-4 md:p-6 overflow-x-hidden">
                    <div className="mx-auto max-w-7xl">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
