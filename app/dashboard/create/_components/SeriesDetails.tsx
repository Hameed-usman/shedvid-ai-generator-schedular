"use client"

import React from 'react';
import { cn } from "@/lib/utils";
import { Clock, Instagram, Mail, Youtube, Check } from "lucide-react";

// Using SVG for TikTok to avoid react-icons dependency issues

// Assuming react-icons might not be available, I will use a Lucide generic or text for TikTok if it fails, but I'll try to use a placeholder first.
// Actually, standard project setup often excludes specific icon packs. 
// I will use a custom SVG for Tiktok to avoid dependency issues if react-icons isn't there.

const TikTokIcon = ({ className }: { className?: string }) => (
    <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        height="1em"
        width="1em"
        className={className}
    >
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93v10.1c0 1.9-1.35 3.48-3.23 3.53-4.4.12-6.3-5.46-3.15-6.8.66-.29 1.37-.27 2.06-.4v3.83c-1.3.06-2.58.64-2.83 1.94-.23 1.18.67 2.37 1.83 2.53 1.25.17 2.45-.66 2.66-1.92.05-1.9 0-3.8 0-5.71V.02z" />
    </svg>
);


interface SeriesDetailsProps {
    formData: any;
    setFormData: React.Dispatch<React.SetStateAction<any>>;
}

export default function SeriesDetails({ formData, setFormData }: SeriesDetailsProps) {

    const platforms = [
        { id: 'tiktok', name: 'TikTok', icon: TikTokIcon, color: 'hover:text-pink-500' },
        { id: 'youtube', name: 'YouTube Shorts', icon: Youtube, color: 'hover:text-red-500' },
        { id: 'instagram', name: 'Instagram Reels', icon: Instagram, color: 'hover:text-purple-500' },
        { id: 'email', name: 'Email', icon: Mail, color: 'hover:text-blue-500' },
    ];

    const durations = [
        { value: '30-50', label: '30-50 Seconds' },
        { value: '60-70', label: '60-70 Seconds' },
    ];

    const togglePlatform = (id: string) => {
        const current = formData.platforms || [];
        if (current.includes(id)) {
            setFormData({ ...formData, platforms: current.filter((p: string) => p !== id) });
        } else {
            setFormData({ ...formData, platforms: [...current, id] });
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
                <h2 className="text-2xl font-bold text-white mb-2">Series Details</h2>
                <p className="text-slate-400">Finalize your series configuration.</p>
            </div>

            <div className="space-y-6">
                {/* Series Name */}
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Series Name</label>
                    <input
                        type="text"
                        value={formData.seriesName || ''}
                        onChange={(e) => setFormData({ ...formData, seriesName: e.target.value })}
                        placeholder="e.g., Daily Tech Facts"
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-600"
                    />
                </div>

                {/* Duration */}
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Video Duration</label>
                    <div className="grid grid-cols-2 gap-4">
                        {durations.map((duration) => (
                            <div
                                key={duration.value}
                                onClick={() => setFormData({ ...formData, duration: duration.value })}
                                className={cn(
                                    "cursor-pointer p-4 rounded-lg border-2 text-center transition-all",
                                    formData.duration === duration.value
                                        ? "border-indigo-500 bg-indigo-500/10 text-indigo-400"
                                        : "border-slate-800 bg-slate-900/50 text-slate-400 hover:border-slate-700"
                                )}
                            >
                                <span className="font-semibold">{duration.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Platforms */}
                <div className="space-y-3">
                    <label className="text-sm font-medium text-slate-300">Destination Platforms</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {platforms.map((platform) => {
                            const isSelected = (formData.platforms || []).includes(platform.id);
                            return (
                                <div
                                    key={platform.id}
                                    onClick={() => togglePlatform(platform.id)}
                                    className={cn(
                                        "cursor-pointer p-3 rounded-lg border-2 flex flex-col items-center gap-2 transition-all relative",
                                        isSelected
                                            ? "border-indigo-500 bg-indigo-500/10 text-white"
                                            : "border-slate-800 bg-slate-900/50 text-slate-500 hover:border-slate-700 hover:text-slate-300"
                                    )}
                                >
                                    {isSelected && (
                                        <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
                                    )}
                                    <platform.icon className={cn("w-6 h-6 transition-colors", platform.color)} />
                                    <span className="text-xs font-medium">{platform.name}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Publish Time */}
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                        <Clock className="w-4 h-4 text-indigo-400" />
                        Daily Publish Time
                    </label>
                    <input
                        type="time"
                        value={formData.publishTime || ''}
                        onChange={(e) => setFormData({ ...formData, publishTime: e.target.value })}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all [color-scheme:dark]"
                    />
                    <div className="flex items-start gap-2 bg-yellow-500/10 border border-yellow-500/20 p-3 rounded-lg mt-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-yellow-500 mt-1.5 shrink-0" />
                        <p className="text-xs text-yellow-200/80 leading-relaxed">
                            Video will generate 3-6 hours before video publish time to ensure fresh content.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
