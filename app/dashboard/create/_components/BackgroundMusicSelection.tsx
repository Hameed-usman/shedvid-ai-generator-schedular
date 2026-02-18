"use client"

import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Play, Pause, Music } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card } from "@/components/ui/card";

export interface BackgroundMusic {
    id: string;
    name: string;
    url: string;
}

const MUSIC_TRACKS: BackgroundMusic[] = [
    {
        id: 'basketball',
        name: 'Basketball Instagram Reels',
        url: 'https://ik.imagekit.io/Tubeguruji/BgMusic/basketball-instagram-reels-music-461852.mp3'
    },
    {
        id: 'marketing_1',
        name: 'Instagram Reels Marketing',
        url: 'https://ik.imagekit.io/Tubeguruji/BgMusic/instagram-reels-marketing-music-469052.mp3'
    },
    {
        id: 'marketing_2',
        name: 'Instagram Reels Marketing (Soft)',
        url: 'https://ik.imagekit.io/Tubeguruji/BgMusic/instagram-reels-marketing-music-384448.mp3'
    },
    {
        id: 'trending',
        name: 'Trending Instagram Reels',
        url: 'https://ik.imagekit.io/Tubeguruji/BgMusic/trending-instagram-reels-music-447249.mp3'
    }
];

interface BackgroundMusicSelectionProps {
    onMusicSelect: (musicUrl: string) => void;
    selectedMusicUrl: string;
}

export default function BackgroundMusicSelection({
    onMusicSelect,
    selectedMusicUrl
}: BackgroundMusicSelectionProps) {
    const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    const togglePreview = (track: BackgroundMusic) => {
        if (playingTrackId === track.id) {
            audioRef.current?.pause();
            setPlayingTrackId(null);
        } else {
            if (audioRef.current) {
                audioRef.current.pause();
            }
            const audio = new Audio(track.url);
            audio.onended = () => setPlayingTrackId(null);
            audioRef.current = audio;
            audio.play().catch(e => console.error("Audio playback error:", e));
            setPlayingTrackId(track.id);
        }
    };

    useEffect(() => {
        return () => {
            audioRef.current?.pause();
        };
    }, []);

    return (
        <div className="w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold text-white mb-2">Select Background Music</h2>
            <p className="text-slate-400 mb-6">Choose a track to enhance your video's vibe.</p>

            <ScrollArea className="h-[450px] pr-4">
                <div className="grid grid-cols-1 gap-3">
                    {MUSIC_TRACKS.map((track) => (
                        <Button
                            variant="ghost"
                            key={track.id}
                            onClick={() => onMusicSelect(track.url)}
                            className={cn(
                                "w-full h-auto flex items-center justify-between p-4 rounded-xl border-2 transition-all duration-300 cursor-pointer bg-slate-900/40 group hover:bg-slate-900/60 backdrop-blur-sm",
                                selectedMusicUrl === track.url
                                    ? "border-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.15)] bg-slate-900"
                                    : "border-slate-800 hover:border-slate-700"
                            )}
                        >
                            <div className="flex items-center gap-4 text-left">
                                <div className={cn(
                                    "w-10 h-10 rounded-full flex items-center justify-center transition-colors relative",
                                    selectedMusicUrl === track.url ? "bg-indigo-500/20 text-indigo-400" : "bg-slate-800 text-slate-400 group-hover:bg-slate-700 group-hover:text-slate-300"
                                )}>
                                    <Music className="w-5 h-5" />
                                    {selectedMusicUrl === track.url && (
                                        <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-indigo-500 flex items-center justify-center border border-slate-900">
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="w-2 h-2 text-white">
                                                <polyline points="20 6 9 17 4 12" />
                                            </svg>
                                        </div>
                                    )}
                                </div>
                                <div>
                                    <h4 className={cn(
                                        "font-medium transition-colors",
                                        selectedMusicUrl === track.url ? "text-white" : "text-slate-200 group-hover:text-white"
                                    )}>
                                        {track.name}
                                    </h4>
                                    <p className="text-xs text-slate-500">Unknown Artist</p>
                                </div>
                            </div>

                            <div
                                role="button"
                                tabIndex={0}
                                className={cn(
                                    "h-9 w-9 rounded-full bg-slate-800 hover:bg-indigo-600 hover:text-white transition-all z-10 flex items-center justify-center",
                                    playingTrackId === track.id && "bg-indigo-600 text-white animate-pulse"
                                )}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    togglePreview(track);
                                }}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" || e.key === " ") {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        togglePreview(track);
                                    }
                                }}
                            >
                                {playingTrackId === track.id ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
                            </div>
                        </Button>
                    ))}
                </div>
            </ScrollArea>
        </div>
    );
}
