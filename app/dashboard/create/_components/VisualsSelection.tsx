"use client"

import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { ScrollArea } from "@/components/ui/scroll-area";
import { Check } from 'lucide-react';

export interface VideoStyle {
    id: string;
    name: string;
    imagePath: string;
}

const VIDEO_STYLES: VideoStyle[] = [
    {
        id: 'style-1',
        name: 'Realistic Cinematic',
        imagePath: '/VIDEO-STYLE-IMG/SHEDVID-01 (1).png'
    },
    {
        id: 'style-2',
        name: 'Cartoon Animation',
        imagePath: '/VIDEO-STYLE-IMG/SHEDVID-02.png'
    },
    {
        id: 'style-3',
        name: 'Comic Book',
        imagePath: '/VIDEO-STYLE-IMG/SHEDVID-03.png'
    }
];

interface VisualsSelectionProps {
    onStyleSelect: (styleId: string) => void;
    selectedStyleId: string;
}

export default function VisualsSelection({
    onStyleSelect,
    selectedStyleId
}: VisualsSelectionProps) {
    return (
        <div className="w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold text-white mb-2">Select Video Style</h2>
            <p className="text-slate-400 mb-6">Choose the visual style for your AI-generated video.</p>

            <ScrollArea className="h-[450px] pr-4">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pb-4">
                    {VIDEO_STYLES.map((style) => (
                        <div
                            key={style.id}
                            onClick={() => onStyleSelect(style.id)}
                            className={cn(
                                "relative rounded-xl overflow-hidden border-2 cursor-pointer transition-all duration-300 group aspect-[9/16]",
                                selectedStyleId === style.id
                                    ? "border-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.4)] scale-[1.02]"
                                    : "border-slate-800 hover:border-slate-600 hover:scale-[1.01]"
                            )}
                        >
                            <Image
                                src={style.imagePath}
                                alt={style.name}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                            />

                            {/* Overlay Gradient */}
                            <div className={cn(
                                "absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent transition-opacity duration-300",
                                selectedStyleId === style.id ? "opacity-100" : "opacity-60 group-hover:opacity-80"
                            )} />

                            {/* Checkbox Indicator */}
                            <div className={cn(
                                "absolute top-3 right-3 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300 z-10",
                                selectedStyleId === style.id
                                    ? "bg-indigo-600 border-indigo-600 scale-100"
                                    : "bg-black/40 border-slate-300/50 scale-90 group-hover:scale-100"
                            )}>
                                {selectedStyleId === style.id && <Check className="w-5 h-5 text-white" />}
                            </div>

                            {/* Label */}
                            <div className="absolute bottom-0 left-0 w-full p-4">
                                <h3 className={cn(
                                    "font-bold text-lg text-white transition-all duration-300 transform",
                                    selectedStyleId === style.id ? "translate-y-0" : "translate-y-1"
                                )}>
                                    {style.name}
                                </h3>
                            </div>
                        </div>
                    ))}
                </div>
            </ScrollArea>
        </div>
    );
}
