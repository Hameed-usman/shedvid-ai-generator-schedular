import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

interface NicheSelectionProps {
    onNicheSelect: (niche: string) => void;
    selectedNiche: string;
}

const AVAILABLE_NICHES = [
    {
        id: 'scary-stories',
        label: 'Scary Stories',
        description: 'Spine-chilling tales and creepy pastas for horror lovers.',
        color: 'from-red-500/20 to-orange-500/20 hover:border-red-500/50'
    },
    {
        id: 'motivational',
        label: 'Motivational',
        description: 'Inspiring quotes and speeches to boost productivity.',
        color: 'from-emerald-500/20 to-teal-500/20 hover:border-emerald-500/50'
    },
    {
        id: 'bedtime-stories',
        label: 'Bedtime Stories',
        description: 'Calm and soothing stories for sleep and relaxation.',
        color: 'from-blue-500/20 to-indigo-500/20 hover:border-blue-500/50'
    },
    {
        id: 'fun-facts',
        label: 'Fun Facts',
        description: 'Interesting and mind-blowing facts about the world.',
        color: 'from-yellow-500/20 to-amber-500/20 hover:border-yellow-500/50'
    },
    {
        id: 'history',
        label: 'History',
        description: 'Historical events and biographies of famous figures.',
        color: 'from-stone-500/20 to-neutral-500/20 hover:border-stone-500/50'
    },
    {
        id: 'science-tech',
        label: 'Science & Tech',
        description: 'Latest breakthroughs and explained scientific concepts.',
        color: 'from-cyan-500/20 to-sky-500/20 hover:border-cyan-500/50'
    },
];

export default function NicheSelection({ onNicheSelect, selectedNiche }: NicheSelectionProps) {
    const [customNiche, setCustomNiche] = useState('');

    return (
        <div className="w-full">
            <h2 className="text-2xl font-bold text-white mb-2">Choose a Niche</h2>
            <p className="text-slate-400 mb-6">Select the theme for your automated video series.</p>

            <Tabs defaultValue="available" className="w-full">
                <TabsList className="grid w-full grid-cols-2 bg-slate-900 mb-6">
                    <TabsTrigger value="available">Available Niches</TabsTrigger>
                    <TabsTrigger value="custom">Custom Niche</TabsTrigger>
                </TabsList>

                <TabsContent value="available">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {AVAILABLE_NICHES.map((niche) => (
                            <div
                                key={niche.id}
                                role="button"
                                tabIndex={0}
                                onClick={() => onNicheSelect(niche.label)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        onNicheSelect(niche.label);
                                    }
                                }}
                                className={cn(
                                    "relative p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer bg-gradient-to-br group focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-slate-950",
                                    niche.color,
                                    selectedNiche === niche.label
                                        ? "border-sky-500 shadow-[0_0_15px_rgba(14,165,233,0.3)] scale-[1.02]"
                                        : "border-slate-800 hover:scale-[1.01]"
                                )}
                            >
                                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-sky-300 transition-colors">{niche.label}</h3>
                                <p className="text-sm text-slate-400 leading-snug">{niche.description}</p>

                                {selectedNiche === niche.label && (
                                    <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-sky-500 flex items-center justify-center animate-in zoom-in duration-300">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 text-white">
                                            <polyline points="20 6 9 17 4 12" />
                                        </svg>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </TabsContent>

                <TabsContent value="custom">
                    <Card className="bg-slate-900 border-slate-800 p-6">
                        <h3 className="text-lg font-medium text-white mb-4">Create Your Own Niche</h3>
                        <textarea
                            className="w-full h-32 bg-slate-950 border border-slate-700 rounded-lg p-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none"
                            placeholder="Describe your niche in detail (e.g., 'Cooking tips for college students with limited budget')..."
                            value={customNiche}
                            onChange={(e) => {
                                setCustomNiche(e.target.value);
                                onNicheSelect(e.target.value);
                            }}
                        />
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
