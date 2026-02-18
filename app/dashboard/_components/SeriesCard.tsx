"use client"

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { MoreVertical, Edit, Play, Pause, Trash2, Eye, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

export interface VideoSeries {
    id: string;
    series_name: string;
    video_style_id: string;
    niche: string;
    created_at: string;
    status?: 'active' | 'paused';
    platforms?: string[];
}

interface SeriesCardProps {
    series: VideoSeries;
    onUpdate: () => void;
}

// Map video style IDs to their image paths (from VisualsSelection component)
const VIDEO_STYLE_IMAGES: Record<string, string> = {
    'style-1': '/VIDEO-STYLE-IMG/SHEDVID-01 (1).png',
    'style-2': '/VIDEO-STYLE-IMG/SHEDVID-02.png',
    'style-3': '/VIDEO-STYLE-IMG/SHEDVID-03.png',
};

export default function SeriesCard({ series, onUpdate }: SeriesCardProps) {
    const router = useRouter();
    const [isDeleting, setIsDeleting] = useState(false);
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);
    const [isUpdating, setIsUpdating] = useState(false);
    const [popoverOpen, setPopoverOpen] = useState(false);

    const thumbnailImage = VIDEO_STYLE_IMAGES[series.video_style_id] || '/VIDEO-STYLE-IMG/SHEDVID-01 (1).png';
    const isPaused = series.status === 'paused';

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    const handleEdit = () => {
        setPopoverOpen(false);
        router.push(`/dashboard/edit/${series.id}`);
    };

    const handleTogglePause = async () => {
        setIsUpdating(true);
        setPopoverOpen(false);
        try {
            const response = await fetch(`/api/video-series/${series.id}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    status: isPaused ? 'active' : 'paused'
                }),
            });

            if (!response.ok) {
                throw new Error('Failed to update series');
            }

            onUpdate();
        } catch (error) {
            console.error('Error updating series:', error);
            alert('Failed to update series status');
        } finally {
            setIsUpdating(false);
        }
    };

    const handleDelete = async () => {
        setIsDeleting(true);
        try {
            const response = await fetch(`/api/video-series/${series.id}`, {
                method: 'DELETE',
            });

            if (!response.ok) {
                throw new Error('Failed to delete series');
            }

            setShowDeleteDialog(false);
            onUpdate();
        } catch (error) {
            console.error('Error deleting series:', error);
            alert('Failed to delete series');
        } finally {
            setIsDeleting(false);
        }
    };

    const handleViewVideos = () => {
        router.push(`/dashboard/series/${series.id}/videos`);
    };

    const handleGenerateVideo = () => {
        router.push(`/dashboard/series/${series.id}/generate`);
    };

    return (
        <>
            <div className="group relative bg-slate-900 rounded-xl overflow-hidden border border-slate-800 hover:border-slate-700 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10">
                {/* Thumbnail with Edit Button Overlay */}
                <div className="relative aspect-[9/16] overflow-hidden">
                    <Image
                        src={thumbnailImage}
                        alt={series.series_name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                    {/* Edit Icon Button - Top Right */}
                    <button
                        onClick={handleEdit}
                        className="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/60 backdrop-blur-sm border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-indigo-600 hover:border-indigo-500 hover:scale-110 z-10"
                        aria-label="Edit series"
                    >
                        <Edit className="w-4 h-4 text-white" />
                    </button>

                    {/* Status Badge */}
                    {isPaused && (
                        <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-orange-500/90 backdrop-blur-sm border border-orange-400/50 flex items-center gap-1.5">
                            <Pause className="w-3 h-3 text-white" />
                            <span className="text-xs font-semibold text-white">Paused</span>
                        </div>
                    )}
                </div>

                {/* Content Section */}
                <div className="p-4">
                    {/* Series Name & Date */}
                    <div className="flex items-start justify-between mb-3">
                        <div className="flex-1 min-w-0">
                            <h3 className="text-lg font-bold text-white mb-1 truncate">
                                {series.series_name}
                            </h3>
                            <p className="text-sm text-slate-400">
                                Created {formatDate(series.created_at)}
                            </p>
                        </div>

                        {/* Popover Menu */}
                        <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
                            <PopoverTrigger asChild>
                                <button
                                    className="ml-2 w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors"
                                    aria-label="More options"
                                >
                                    <MoreVertical className="w-4 h-4 text-slate-400" />
                                </button>
                            </PopoverTrigger>
                            <PopoverContent className="w-48 p-2" align="end">
                                <div className="flex flex-col gap-1">
                                    <button
                                        onClick={handleEdit}
                                        className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-slate-800 transition-colors text-left"
                                    >
                                        <Edit className="w-4 h-4 text-slate-400" />
                                        <span className="text-sm text-white">Edit</span>
                                    </button>
                                    <button
                                        onClick={handleTogglePause}
                                        disabled={isUpdating}
                                        className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-slate-800 transition-colors text-left disabled:opacity-50"
                                    >
                                        {isPaused ? (
                                            <>
                                                <Play className="w-4 h-4 text-green-400" />
                                                <span className="text-sm text-white">Resume</span>
                                            </>
                                        ) : (
                                            <>
                                                <Pause className="w-4 h-4 text-orange-400" />
                                                <span className="text-sm text-white">Pause</span>
                                            </>
                                        )}
                                    </button>
                                    <button
                                        onClick={() => {
                                            setPopoverOpen(false);
                                            setShowDeleteDialog(true);
                                        }}
                                        className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-red-500/10 transition-colors text-left"
                                    >
                                        <Trash2 className="w-4 h-4 text-red-400" />
                                        <span className="text-sm text-red-400">Delete</span>
                                    </button>
                                </div>
                            </PopoverContent>
                        </Popover>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                        <Button
                            onClick={handleViewVideos}
                            variant="outline"
                            className="flex-1 bg-slate-800 border-slate-700 hover:bg-slate-700 hover:border-slate-600 text-white"
                            size="sm"
                        >
                            <Eye className="w-4 h-4 mr-2" />
                            View Videos
                        </Button>
                        <Button
                            onClick={handleGenerateVideo}
                            className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white border-0"
                            size="sm"
                        >
                            <Sparkles className="w-4 h-4 mr-2" />
                            Generate
                        </Button>
                    </div>
                </div>
            </div>

            {/* Delete Confirmation Dialog */}
            <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Delete Series</DialogTitle>
                        <DialogDescription>
                            Are you sure you want to delete "{series.series_name}"? This action cannot be undone and will remove all associated videos.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button
                            variant="outline"
                            onClick={() => setShowDeleteDialog(false)}
                            disabled={isDeleting}
                            className="bg-slate-800 border-slate-700 hover:bg-slate-700 text-white"
                        >
                            Cancel
                        </Button>
                        <Button
                            onClick={handleDelete}
                            disabled={isDeleting}
                            className="bg-red-600 hover:bg-red-700 text-white"
                        >
                            {isDeleting ? 'Deleting...' : 'Delete'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}
