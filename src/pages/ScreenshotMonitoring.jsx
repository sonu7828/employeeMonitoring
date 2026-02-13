import React, { useState } from 'react';
import {
    Grid,
    List,
    Filter,
    Eye,
    EyeOff,
    Calendar,
    Download,
    Trash2,
    CalendarCheck,
    ChevronDown
} from 'lucide-react';

const ScreenshotCard = ({ id, time, url, isBlurred, employee }) => {
    const [blurred, setBlurred] = useState(isBlurred);

    return (
        <div className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
            <div className="relative aspect-video w-full overflow-hidden bg-slate-100">
                <img
                    src={url}
                    alt={`Screenshot at ${time}`}
                    className={`h-full w-full object-cover transition-all duration-300 ${blurred ? "blur-md scale-110" : ""}`}
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity group-hover:opacity-100 flex items-center justify-center gap-3">
                    <button
                        onClick={() => setBlurred(!blurred)}
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md hover:bg-white/40"
                        title={blurred ? "Reveal" : "Hide"}
                    >
                        {blurred ? <Eye size={18} /> : <EyeOff size={18} />}
                    </button>
                    <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md hover:bg-white/40">
                        <Download size={18} />
                    </button>
                </div>
                {blurred && <div className="absolute inset-0 flex items-center justify-center">
                    <div className="rounded-full bg-slate-900/40 px-3 py-1 text-[10px] font-bold text-white uppercase backdrop-blur-md border border-white/20">Privacy Blur Active</div>
                </div>}
            </div>
            <div className="p-4 flex items-center justify-between">
                <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{time}</p>
                    <p className="text-sm font-semibold truncate max-w-[150px]">{employee || "Alex Johnson"}</p>
                </div>
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-50 text-slate-400 dark:bg-slate-800">
                    <Trash2 size={16} className="hover:text-red-500 cursor-pointer" />
                </div>
            </div>
        </div>
    );
};

export function ScreenshotMonitoring() {
    const [viewMode, setViewMode] = useState('grid');

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">Screenshot Monitoring</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Visual work verification and compliance gallery.</p>
                </div>
                <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
                    <div className="flex-1 md:flex-none flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
                        <button
                            onClick={() => setViewMode('grid')}
                            className={`p-1.5 rounded ${viewMode === 'grid' ? 'bg-slate-100 dark:bg-slate-800 text-primary-600' : 'text-slate-400'}`}
                        >
                            <Grid size={18} />
                        </button>
                        <button
                            onClick={() => setViewMode('list')}
                            className={`p-1.5 rounded ${viewMode === 'list' ? 'bg-slate-100 dark:bg-slate-800 text-primary-600' : 'text-slate-400'}`}
                        >
                            <List size={18} />
                        </button>
                    </div>
                    <button className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium dark:bg-slate-900 dark:border-slate-800">
                        <Calendar size={18} /> Today <ChevronDown size={14} />
                    </button>
                    <button className="flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">
                        <Filter size={18} /> Filters
                    </button>
                </div>
            </div>

            <div className="rounded-2xl border-2 border-dashed border-slate-200 p-4 dark:border-slate-800">
                <div className="flex flex-wrap gap-4 items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                        <div className="flex -space-x-3">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="h-10 w-10 rounded-full border-2 border-white bg-slate-200 dark:border-slate-950">
                                    <img src={`https://i.pravatar.cc/150?u=${i}`} className="h-full w-full rounded-full" />
                                </div>
                            ))}
                            <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-primary-100 text-xs font-bold text-primary-700 dark:border-slate-950">+12</div>
                        </div>
                        <div className="h-8 w-px bg-slate-200 dark:bg-slate-800"></div>
                        <span className="text-sm font-medium text-slate-500">124 screenshots recorded today</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Capture Frequency:</span>
                        <div className="flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800">
                            <span className="text-xs font-bold">12 per hour</span>
                            <ChevronDown size={12} />
                        </div>
                    </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    <ScreenshotCard id={1} time="10:15 AM" url="https://picsum.photos/seed/a1/800/450" isBlurred={false} />
                    <ScreenshotCard id={2} time="10:20 AM" url="https://picsum.photos/seed/a2/800/450" isBlurred={true} />
                    <ScreenshotCard id={3} time="10:25 AM" url="https://picsum.photos/seed/a3/800/450" isBlurred={false} />
                    <ScreenshotCard id={4} time="10:30 AM" url="https://picsum.photos/seed/a4/800/450" isBlurred={false} />
                    <ScreenshotCard id={5} time="10:35 AM" url="https://picsum.photos/seed/a5/800/450" isBlurred={false} />
                    <ScreenshotCard id={6} time="10:40 AM" url="https://picsum.photos/seed/a6/800/450" isBlurred={true} />
                    <ScreenshotCard id={7} time="10:45 AM" url="https://picsum.photos/seed/a7/800/450" isBlurred={false} />
                    <ScreenshotCard id={8} time="10:50 AM" url="https://picsum.photos/seed/a8/800/450" isBlurred={false} />
                </div>

                <div className="mt-8 flex justify-center">
                    <button className="rounded-lg border border-slate-200 px-6 py-2 text-sm font-semibold hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900">Load More Screenshots</button>
                </div>
            </div>
        </div>
    );
}
