"use client"

import React, { useEffect, useState, useRef } from 'react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from '@/components/ui/button';
import { Play, Pause } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ScrollArea } from "@/components/ui/scroll-area";

export interface Voice {
    model_uuid: string; // DeepGram ID
    name: string;
    language: string;
    gender: string;
    preview_url: string;
    tags?: string[];
}

interface VoiceActorSelectionProps {
    onSelectionChange: (language: string, voiceId: string) => void;
    selectedLanguage: string;
    selectedVoiceId: string;
}

export default function VoiceActorSelection({
    onSelectionChange,
    selectedLanguage,
    selectedVoiceId,
}: VoiceActorSelectionProps) {
    const [voices, setVoices] = useState<Voice[]>([]);
    const [loading, setLoading] = useState(true);
    const [availableLanguages, setAvailableLanguages] = useState<string[]>([]);
    const [playingVoiceId, setPlayingVoiceId] = useState<string | null>(null);

    const audioRef = useRef<HTMLAudioElement | null>(null);

    // Fetch Voices from our internal API (which proxies DeepGram or uses fallback)
    useEffect(() => {
        async function fetchVoices() {
            try {
                const res = await fetch('/api/voices');
                const data = await res.json();

                if (Array.isArray(data)) {
                    setVoices(data);
                    const langs = Array.from(new Set(data.map((v: any) => v.language))).sort();
                    setAvailableLanguages(langs);

                    // Auto-select first language if none selected and languages only contain English for now
                    if (!selectedLanguage && langs.length > 0) {
                        // Optional: Auto-select logic if desired, or let user choose
                    }
                }
            } catch (error) {
                console.error("Failed to fetch voices", error);
            } finally {
                setLoading(false);
            }
        }
        fetchVoices();
    }, [selectedLanguage]);

    // Filter voices based on selected language
    const filteredVoices = voices.filter(v => v.language === selectedLanguage);

    // Audio Preview Handler
    const togglePreview = (previewUrl: string, voiceId: string) => {
        if (playingVoiceId === voiceId) {
            audioRef.current?.pause();
            setPlayingVoiceId(null);
        } else {
            if (audioRef.current) {
                audioRef.current.pause();
            }
            const audio = new Audio(previewUrl);
            audio.onended = () => setPlayingVoiceId(null);
            audioRef.current = audio;
            audio.play().catch(e => console.error("Audio playback error:", e));
            setPlayingVoiceId(voiceId);
        }
    };

    useEffect(() => {
        return () => {
            audioRef.current?.pause();
        };
    }, []);

    if (loading) {
        return (
            <div className="w-full space-y-4">
                <Skeleton className="h-10 w-full md:w-1/3" />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[1, 2, 3].map((i) => (
                        <Skeleton key={i} className="h-40 w-full rounded-xl" />
                    ))}
                </div>
            </div>
        )
    }

    return (
        <div className="w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold text-white mb-2">Select Language & Voice</h2>
            <p className="text-slate-400 mb-6">Choose the perfect AI narrator for your videos.</p>

            {/* Language Selection */}
            <div className="mb-8 max-w-sm">
                <label className="text-sm font-medium text-slate-300 mb-2 block">Voice Language</label>
                <Select
                    value={selectedLanguage}
                    onValueChange={(val) => onSelectionChange(val, '')} // Reset voice when language changes
                >
                    <SelectTrigger className="bg-slate-900 border-slate-800 text-white h-11">
                        <SelectValue placeholder="Select Language" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-900 border-slate-800 text-white">
                        {availableLanguages.map((lang) => (
                            <SelectItem key={lang} value={lang} className="focus:bg-slate-800 focus:text-white cursor-pointer">
                                {lang}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {/* Voice Grid */}
            {selectedLanguage && (
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-white">Available Voices ({filteredVoices.length})</h3>

                    <ScrollArea className="h-[420px] pr-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-4">
                            {filteredVoices.map((voice) => (
                                <div
                                    key={voice.model_uuid || voice.name} // Use model_uuid or name as key
                                    onClick={() => onSelectionChange(selectedLanguage, voice.model_uuid || voice.name)}
                                    className={cn(
                                        "relative p-5 rounded-xl border-2 transition-all duration-300 cursor-pointer bg-slate-900/40 group hover:bg-slate-900/80 backdrop-blur-sm",
                                        selectedVoiceId === (voice.model_uuid || voice.name)
                                            ? "border-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.25)] bg-slate-900"
                                            : "border-slate-800 hover:border-slate-600"
                                    )}
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h4 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors flex items-center gap-2">
                                                {voice.name}
                                                {selectedVoiceId === (voice.model_uuid || voice.name) && (
                                                    <div className="w-5 h-5 rounded-full bg-indigo-500 flex items-center justify-center animate-in zoom-in duration-300">
                                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3 text-white">
                                                            <polyline points="20 6 9 17 4 12" />
                                                        </svg>
                                                    </div>
                                                )}
                                            </h4>
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-slate-800 text-slate-400">{voice.gender}</span>
                                                {voice.tags && voice.tags.slice(0, 1).map(tag => (
                                                    <span key={tag} className="px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-indigo-500/10 text-indigo-400">{tag}</span>
                                                ))}
                                            </div>
                                        </div>
                                        <Button
                                            size="icon"
                                            variant="ghost"
                                            className={cn(
                                                "h-9 w-9 rounded-full bg-slate-800 hover:bg-indigo-600 hover:text-white transition-all",
                                                playingVoiceId === (voice.model_uuid || voice.name) && "bg-indigo-600 text-white animate-pulse"
                                            )}
                                            // Prevent selecting the card when clicking play
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                togglePreview(voice.preview_url, voice.model_uuid || voice.name);
                                            }}
                                        >
                                            {playingVoiceId === (voice.model_uuid || voice.name) ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
                                        </Button>
                                    </div>

                                    {/* Visualizer effect placeholder */}
                                    <div className="flex gap-0.5 items-end justify-center h-8 w-full opacity-30 group-hover:opacity-100 transition-opacity">
                                        {[...Array(20)].map((_, i) => (
                                            <div
                                                key={i}
                                                className={cn(
                                                    "w-1 bg-indigo-400 rounded-t-sm transition-all duration-500",
                                                    playingVoiceId === (voice.model_uuid || voice.name) ? "animate-bounce" : ""
                                                )}
                                                style={{
                                                    height: `${Math.random() * 100}%`,
                                                    animationDelay: `${i * 0.05}s`
                                                }}
                                            />
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </ScrollArea>
                </div>
            )}

            {!selectedLanguage && (
                <div className="h-64 border-2 border-dashed border-slate-800 rounded-xl flex flex-col items-center justify-center text-slate-500 bg-slate-900/20">
                    <p>Please select a language to view available voices</p>
                </div>
            )}
        </div>
    );
}
