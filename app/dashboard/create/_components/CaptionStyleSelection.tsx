"use client"

import React, { useState, useEffect } from 'react';
import { cn } from "@/lib/utils";
import { Check, Play, Settings2 } from "lucide-react";

interface CaptionStyleSelectionProps {
    onStyleSelect: (styleId: string) => void;
    selectedStyleId: string;
}

interface CaptionPreviewProps {
    styleId: string;
    isActive: boolean;
}

const CaptionPreview = ({ styleId, isActive }: CaptionPreviewProps) => {
    const text = "This is a caption";
    const words = text.split(" ");

    // Reset animation when becomes active or simply loop
    const [key, setKey] = useState(0);

    useEffect(() => {
        if (isActive) {
            const interval = setInterval(() => {
                setKey(k => k + 1);
            }, 2000); // Re-trigger animation every 2s
            return () => clearInterval(interval);
        }
    }, [isActive]);

    // Common container style
    const containerClass = "w-full h-32 bg-slate-900/50 rounded-lg flex items-center justify-center overflow-hidden relative";

    switch (styleId) {
        case 'pop':
            return (
                <div className={containerClass}>
                    <div key={key} className="flex gap-2">
                        {words.map((word, i) => (
                            <span
                                key={i}
                                className="text-xl font-bold text-white animate-[caption-pop_0.3s_ease-out_forwards]"
                                style={{ animationDelay: `${i * 0.2}s`, opacity: 0 }}
                            >
                                {word}
                            </span>
                        ))}
                    </div>
                </div>
            );
        case 'typewriter':
            return (
                <div className={containerClass}>
                    <div key={key} className="text-xl font-mono text-emerald-400 border-r-2 border-emerald-400 pr-1 overflow-hidden whitespace-nowrap animate-[caption-typewriter_1.5s_steps(40,end)_forwards]" style={{ width: 0 }}>
                        {text}
                    </div>
                </div>
            );
        case 'fade':
            return (
                <div className={containerClass}>
                    <div key={key} className="flex gap-2">
                        {words.map((word, i) => (
                            <span
                                key={i}
                                className="text-xl font-medium text-slate-200 transition-opacity duration-500"
                                style={{
                                    opacity: 0,
                                    animation: `fade-in 0.5s ease-out forwards ${i * 0.3}s`
                                }}
                            >
                                <style jsx>{`
                                    @keyframes fade-in { to { opacity: 1; } }
                                `}</style>
                                {word}
                            </span>
                        ))}
                    </div>
                </div>
            );
        case 'slide':
            return (
                <div className={containerClass}>
                    <div key={key} className="flex gap-2 overflow-hidden">
                        {words.map((word, i) => (
                            <span
                                key={i}
                                className="text-xl font-bold text-indigo-400 animate-[caption-slide-up_0.4s_ease-out_forwards]"
                                style={{ animationDelay: `${i * 0.15}s`, opacity: 0 }}
                            >
                                {word}
                            </span>
                        ))}
                    </div>
                </div>
            );
        case 'neon':
            return (
                <div className={containerClass}>
                    <span className="text-2xl font-bold text-white animate-[caption-neon_1.5s_ease-in-out_infinite]">
                        NEON GLOW
                    </span>
                </div>
            );
        case 'bounce':
            return (
                <div className={containerClass}>
                    <div key={key} className="flex gap-2">
                        {words.map((word, i) => (
                            <span
                                key={i}
                                className="text-xl font-black text-yellow-400 animate-[caption-bounce_0.6s_ease-in-out_infinite]"
                                style={{ animationDelay: `${i * 0.1}s` }}
                            >
                                {word}
                            </span>
                        ))}
                    </div>
                </div>
            );
        default:
            return <div className={containerClass}><span className="text-white">Preview</span></div>;
    }
}

export default function CaptionStyleSelection({ onStyleSelect, selectedStyleId }: CaptionStyleSelectionProps) {
    const styles = [
        { id: 'pop', name: 'Pop In', description: 'Energetic word-by-word pop' },
        { id: 'typewriter', name: 'Typewriter', description: 'Classic terminal style reveal' },
        { id: 'fade', name: 'Cinematic Fade', description: 'Smooth elegant fade in' },
        { id: 'slide', name: 'Slide Up', description: 'Modern rising text' },
        { id: 'neon', name: 'Neon Pulse', description: 'Glowing cyberpunk vibe' },
        { id: 'bounce', name: 'Bouncy', description: 'Playful bouncing text' },
    ];

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-white">Choose Caption Style</h2>
                    <p className="text-slate-400">Select how your captions will be animated in the video.</p>
                </div>
                <div className="p-3 rounded-full bg-slate-800/50 backdrop-blur-sm border border-slate-700">
                    <Settings2 className="w-6 h-6 text-indigo-400" />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {styles.map((style) => (
                    <div
                        key={style.id}
                        role="button"
                        tabIndex={0}
                        aria-pressed={selectedStyleId === style.id}
                        onClick={() => onStyleSelect(style.id)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                onStyleSelect(style.id);
                            }
                        }}
                        className={cn(
                            "group cursor-pointer rounded-xl border-2 transition-all duration-300 relative overflow-hidden bg-slate-900/40 p-1 text-left focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-slate-950",
                            selectedStyleId === style.id
                                ? "border-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.3)] bg-slate-800/60"
                                : "border-slate-800 hover:border-slate-600 hover:bg-slate-800/40"
                        )}
                    >
                        {/* Preview Area */}
                        <div className="mb-3">
                            <CaptionPreview styleId={style.id} isActive={true} />
                        </div>

                        {/* Info Area */}
                        <div className="px-3 pb-3">
                            <div className="flex justify-between items-center mb-1">
                                <h3 className={cn(
                                    "font-semibold text-lg transition-colors",
                                    selectedStyleId === style.id ? "text-indigo-400" : "text-white group-hover:text-indigo-300"
                                )}>
                                    {style.name}
                                </h3>
                                {selectedStyleId === style.id && (
                                    <div className="bg-indigo-500 rounded-full p-1 animate-in zoom-in">
                                        <Check className="w-3 h-3 text-white" />
                                    </div>
                                )}
                            </div>
                            <p className="text-sm text-slate-500">{style.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
