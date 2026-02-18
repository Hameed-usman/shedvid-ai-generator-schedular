"use client"

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Loader2 } from 'lucide-react';
import SeriesCard, { VideoSeries } from './_components/SeriesCard';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

export default function DashboardPage() {
    const router = useRouter();
    const [series, setSeries] = useState<VideoSeries[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchSeries = async () => {
        try {
            setLoading(true);
            const response = await fetch('/api/video-series');

            if (!response.ok) {
                throw new Error('Failed to fetch series');
            }

            const result = await response.json();
            setSeries(result.data || []);
            setError(null);
        } catch (err) {
            console.error('Error fetching series:', err);
            setError('Failed to load your series. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSeries();
    }, []);

    const handleSeriesUpdate = () => {
        fetchSeries();
    };

    if (loading) {
        return (
            <div className="p-10">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <Skeleton className="h-10 w-64 mb-2 bg-slate-800" />
                        <Skeleton className="h-5 w-96 bg-slate-800" />
                    </div>
                    <Skeleton className="h-10 w-40 bg-slate-800" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="space-y-4">
                            <Skeleton className="aspect-[9/16] w-full rounded-xl bg-slate-800" />
                            <Skeleton className="h-6 w-3/4 bg-slate-800" />
                            <Skeleton className="h-4 w-1/2 bg-slate-800" />
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-10">
                <div className="text-center py-20">
                    <p className="text-red-400 mb-4">{error}</p>
                    <Button
                        onClick={fetchSeries}
                        className="bg-indigo-600 hover:bg-indigo-700"
                    >
                        Try Again
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="p-10">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h2 className="text-3xl font-bold bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent mb-2">
                        Your Video Series
                    </h2>
                    <p className="text-slate-400">
                        Manage your AI-generated video series and create new content.
                    </p>
                </div>
                <Button
                    onClick={() => router.push('/dashboard/create')}
                    className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white"
                >
                    <Plus className="w-5 h-5 mr-2" />
                    Create Series
                </Button>
            </div>

            {/* Series Grid */}
            {series.length === 0 ? (
                <div className="text-center py-20">
                    <div className="max-w-md mx-auto">
                        <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center">
                            <Plus className="w-12 h-12 text-indigo-400" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-3">
                            No Series Yet
                        </h3>
                        <p className="text-slate-400 mb-6">
                            Get started by creating your first video series. Choose your niche, voice, style, and let AI do the rest!
                        </p>
                        <Button
                            onClick={() => router.push('/dashboard/create')}
                            className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white"
                        >
                            <Plus className="w-5 h-5 mr-2" />
                            Create Your First Series
                        </Button>
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {series.map((item) => (
                        <SeriesCard
                            key={item.id}
                            series={item}
                            onUpdate={handleSeriesUpdate}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
