import React, { useState } from 'react';
import {
    Map as MapIcon,
    Navigation,
    History,
    Shield,
    TrendingUp,
    MapPin,
    Clock,
    MoreHorizontal,
    Play,
    Pause,
    SkipBack,
    FastForward,
    Plus
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { locations, routeHistory, geofences, travelStats } from '../data/mockData';

const cn = (...inputs) => twMerge(clsx(inputs));

const LocationStat = ({ label, value, icon: Icon, color }) => (
    <div className="flex items-center gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50">
        <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", color)}>
            <Icon size={20} />
        </div>
        <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{label}</p>
            <p className="text-lg font-bold text-slate-900 dark:text-white">{value}</p>
        </div>
    </div>
);

export function LocationTracking() {
    const [activeTab, setActiveTab] = useState('live'); // live, history, geofencing
    const [isPlaying, setIsPlaying] = useState(false);
    const [playbackTime, setPlaybackTime] = useState(30);

    return (
        <div className="space-y-6 pb-20">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Location Tracking</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Monitor live movements and fleet movement history.</p>
                </div>
                <div className="flex gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
                    <button
                        onClick={() => setActiveTab('live')}
                        className={cn("px-4 py-2 text-sm font-medium rounded-lg transition-all", activeTab === 'live' ? "bg-white text-primary-600 shadow-sm dark:bg-slate-700 dark:text-primary-400" : "text-slate-500 hover:text-slate-700")}
                    >
                        Live Map
                    </button>
                    <button
                        onClick={() => setActiveTab('history')}
                        className={cn("px-4 py-2 text-sm font-medium rounded-lg transition-all", activeTab === 'history' ? "bg-white text-primary-600 shadow-sm dark:bg-slate-700 dark:text-primary-400" : "text-slate-500 hover:text-slate-700")}
                    >
                        History
                    </button>
                    <button
                        onClick={() => setActiveTab('geofencing')}
                        className={cn("px-4 py-2 text-sm font-medium rounded-lg transition-all", activeTab === 'geofencing' ? "bg-white text-primary-600 shadow-sm dark:bg-slate-700 dark:text-primary-400" : "text-slate-500 hover:text-slate-700")}
                    >
                        Geofencing
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-3 space-y-6">
                    {/* Simulated Map */}
                    <div className="relative h-[500px] w-full rounded-2xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900 overflow-hidden group">
                        <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/light-v10/static/-74.006,40.7128,12,0/800x500?access_token=pk.eyJ1IjoibW9ja2VydSIsImEiOiJjbHN2eXJ2NHkwMG5yMnJxd2syZ3p3M2ozIn0.mock_token')] bg-cover bg-center grayscale opacity-50 dark:invert dark:opacity-20" />

                        {/* Grid Pattern Overlay for High-Tech Look */}
                        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

                        {/* Interactive Pins */}
                        {locations.map((loc, idx) => (
                            <div
                                key={loc.id}
                                className="absolute transition-all duration-1000"
                                style={{ top: `${30 + idx * 15}%`, left: `${40 + idx * 10}%` }}
                            >
                                <div className="relative group cursor-pointer">
                                    <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-white dark:bg-slate-800 px-3 py-1 rounded-lg shadow-xl border border-slate-100 dark:border-slate-700 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
                                        <p className="text-xs font-bold">{loc.name}</p>
                                        <p className="text-[10px] text-slate-500">{loc.address}</p>
                                    </div>
                                    <div className="h-4 w-4 bg-primary-600 rounded-full border-2 border-white dark:border-slate-900 shadow-lg animate-pulse" />
                                    <div className="absolute top-0 left-0 h-4 w-4 bg-primary-400 rounded-full animate-ping opacity-75" />
                                </div>
                            </div>
                        ))}

                        {activeTab === 'history' && (
                            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[90%] md:w-[600px] bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200 dark:border-slate-700 p-4 rounded-2xl shadow-2xl z-40">
                                <div className="flex items-center gap-4 mb-3">
                                    <button onClick={() => setIsPlaying(!isPlaying)} className="h-10 w-10 flex items-center justify-center rounded-full bg-primary-600 text-white hover:bg-primary-700 transition-colors">
                                        {isPlaying ? <Pause size={20} /> : <Play size={20} className="ml-0.5" />}
                                    </button>
                                    <div className="flex-1">
                                        <div className="flex justify-between text-xs font-bold mb-1 uppercase tracking-wider text-slate-500">
                                            <span>09:00 AM</span>
                                            <span className="text-primary-600">09:30 AM (Current)</span>
                                            <span>06:00 PM</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                                            <div className="h-full bg-primary-500 transition-all duration-300" style={{ width: `${playbackTime}%` }} />
                                        </div>
                                    </div>
                                    <div className="flex gap-1">
                                        <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg"><SkipBack size={18} /></button>
                                        <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg"><FastForward size={18} /></button>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="absolute top-4 left-4 flex flex-col gap-2">
                            <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200 dark:border-slate-700 rounded-lg shadow-sm p-1">
                                <button className="p-2 text-slate-500 hover:text-primary-600 block transition-colors"><Plus size={20} /></button>
                                <div className="h-px bg-slate-200 dark:bg-slate-700 mx-2" />
                                <button className="p-2 text-slate-500 hover:text-primary-600 block transition-colors"><MoreHorizontal size={20} /></button>
                            </div>
                        </div>

                        <div className="absolute top-4 right-4 space-y-2">
                            <div className="bg-emerald-500/90 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-lg backdrop-blur-sm animate-bounce">
                                LIVE: 12 Vehicles Active
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <LocationStat label="Total Distance" value={travelStats.totalDistance} icon={TrendingUp} color="bg-blue-50 text-blue-600 dark:bg-blue-900/20" />
                        <LocationStat label="Avg Speed" value={travelStats.avgSpeed} icon={Navigation} color="bg-purple-50 text-purple-600 dark:bg-purple-900/20" />
                        <LocationStat label="Geofence Alerts" value="02" icon={Shield} color="bg-amber-50 text-amber-600 dark:bg-amber-900/20" />
                        <LocationStat label="Sync Status" value="Healthy" icon={Clock} color="bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20" />
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
                        <h3 className="text-lg font-bold mb-4">Nearby Employees</h3>
                        <div className="space-y-4">
                            {locations.map(loc => (
                                <div key={loc.id} className="flex items-center gap-3 p-3 rounded-xl border border-transparent hover:border-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all cursor-pointer">
                                    <div className="relative">
                                        <div className="h-10 w-10 rounded-full bg-slate-100 border-2 border-white dark:border-slate-900 overflow-hidden">
                                            <img src={`https://i.pravatar.cc/150?u=${loc.employeeId}`} alt={loc.name} />
                                        </div>
                                        <div className={cn("absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white dark:border-slate-900", loc.status === 'moving' ? "bg-emerald-500" : "bg-primary-500")} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-bold truncate">{loc.name}</p>
                                        <p className="text-[10px] text-slate-500 flex items-center gap-1">
                                            <MapPin size={10} /> {loc.lastSync}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[10px] font-bold text-primary-600 uppercase">Track</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-bold">Work Zones</h3>
                            <button className="text-primary-600 text-xs font-bold hover:underline">Add New</button>
                        </div>
                        <div className="space-y-3">
                            {geofences.map(fence => (
                                <div key={fence.id} className={cn("p-3 rounded-xl border transition-all", fence.color)}>
                                    <div className="flex items-center justify-between">
                                        <p className="text-sm font-bold">{fence.name}</p>
                                        <span className="text-[10px] font-bold opacity-70 italic">{fence.radius}</span>
                                    </div>
                                    <div className="flex items-center justify-between mt-2">
                                        <span className="text-[10px] uppercase font-bold text-slate-500">Alerts: On</span>
                                        <div className="h-4 w-8 bg-emerald-500/80 rounded-full relative">
                                            <div className="absolute right-0.5 top-0.5 h-3 w-3 bg-white rounded-fullShadow-sm" />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <button className="w-full flex items-center justify-center gap-2 rounded-xl bg-slate-900 dark:bg-slate-100 dark:text-slate-900 text-white py-4 font-bold text-sm shadow-lg hover:opacity-90 transition-opacity">
                        <MapIcon size={18} />
                        Live Vehicle Feed
                    </button>
                </div>
            </div>
        </div>
    );
}
