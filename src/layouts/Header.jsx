import React from 'react';
import { Sun, Moon, Bell, Search, UserCircle, Menu } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

export function Header({ onMenuClick }) {
    const { theme, toggleTheme } = useTheme();

    return (
        <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/80 px-4 md:px-6 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80">
            <div className="flex items-center gap-4">
                <button
                    onClick={onMenuClick}
                    className="lg:hidden flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                    <Menu size={24} />
                </button>
                <div className="relative hidden md:block">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="h-10 w-48 lg:w-80 rounded-full border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm focus:border-primary-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                    />
                </div>
            </div>

            <div className="flex items-center gap-2 md:gap-3">
                <button className="flex md:hidden h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100">
                    <Search size={20} />
                </button>
                <button
                    onClick={toggleTheme}
                    className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                    {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                </button>

                <div className="relative">
                    <button className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800">
                        <Bell size={20} />
                        <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-slate-950"></span>
                    </button>
                </div>

                <div className="h-6 w-px bg-slate-200 dark:bg-slate-700"></div>

                <button className="flex items-center gap-2 rounded-lg p-1 hover:bg-slate-100 dark:hover:bg-slate-800">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-300">
                        <UserCircle size={24} />
                    </div>
                    <div className="hidden text-left md:block">
                        <p className="text-sm font-semibold dark:text-slate-100">Jane Smith</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">Admin</p>
                    </div>
                </button>
            </div>
        </header>
    );
}
