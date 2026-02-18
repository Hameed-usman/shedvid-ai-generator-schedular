"use client"

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import CreationStepper from '../../create/_components/CreationStepper';
import CreationBottomBar from '../../create/_components/CreationBottomBar';
import NicheSelection from '../../create/_components/NicheSelection';
import VoiceActorSelection from '../../create/_components/VoiceActorSelection';
import BackgroundMusicSelection from '../../create/_components/BackgroundMusicSelection';
import VisualsSelection from '../../create/_components/VisualsSelection';
import CaptionStyleSelection from '../../create/_components/CaptionStyleSelection';
import SeriesDetails from '../../create/_components/SeriesDetails';

interface EditSeriesPageProps {
    params: Promise<{ id: string }>;
}

export default function EditSeriesPage({ params }: EditSeriesPageProps) {
    const router = useRouter();
    const [seriesId, setSeriesId] = useState<string | null>(null);
    const [activeStep, setActiveStep] = useState(1);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // Initial form state
    const [formData, setFormData] = useState({
        niche: '',
        language: '',
        voiceId: '',
        backgroundMusic: '',
        videoStyleId: '',
        captionStyleId: '',
        seriesName: '',
        duration: '',
        platforms: [],
        publishTime: '',
    });

    // Unwrap params and fetch data
    useEffect(() => {
        const unwrapParams = async () => {
            const resolvedParams = await params;
            setSeriesId(resolvedParams.id);
            fetchSeriesData(resolvedParams.id);
        };
        unwrapParams();
    }, [params]);

    const fetchSeriesData = async (id: string) => {
        try {
            setLoading(true);
            const response = await fetch(`/api/video-series/${id}`);

            if (!response.ok) {
                throw new Error('Failed to fetch series data');
            }

            const result = await response.json();
            const data = result.data;

            // Map the API response to formData structure
            setFormData({
                niche: data.niche || '',
                language: data.language || '',
                voiceId: data.voice_id || '',
                backgroundMusic: data.background_music || '',
                videoStyleId: data.video_style_id || '',
                captionStyleId: data.caption_style_id || '',
                seriesName: data.series_name || '',
                duration: data.duration || '30s',
                platforms: data.platforms || [],
                publishTime: data.publish_time || '',
            });

        } catch (error) {
            console.error('Error fetching series:', error);
            alert('Failed to load series data');
            router.push('/dashboard');
        } finally {
            setLoading(false);
        }
    };

    const handleNext = () => {
        setActiveStep((prev) => Math.min(prev + 1, 6));
    };

    const handleBack = () => {
        setActiveStep((prev) => Math.max(prev - 1, 1));
    };

    // Keep handlers consistent with Create page
    const handleNicheSelect = (niche: string) => {
        setFormData((prev) => ({ ...prev, niche }));
    };

    const handleVoiceSelect = (language: string, voiceId: string) => {
        setFormData((prev) => ({ ...prev, language, voiceId }));
    };

    const handleMusicSelect = (musicUrl: string) => {
        setFormData((prev) => ({ ...prev, backgroundMusic: musicUrl }));
    };

    const handleStyleSelect = (styleId: string) => {
        setFormData((prev) => ({ ...prev, videoStyleId: styleId }));
    };

    const handleCaptionSelect = (styleId: string) => {
        setFormData((prev) => ({ ...prev, captionStyleId: styleId }));
    };

    // Validation logic (Same as Create)
    const isNextDisabled = () => {
        if (activeStep === 1) return !formData.niche;
        if (activeStep === 2) return !formData.language || !formData.voiceId;
        if (activeStep === 3) return !formData.backgroundMusic;
        if (activeStep === 4) return !formData.videoStyleId;
        if (activeStep === 5) return !formData.captionStyleId;
        if (activeStep === 6) return !formData.seriesName || !formData.duration || !formData.platforms?.length || !formData.publishTime;
        return false;
    };

    const handleUpdate = async () => {
        if (!seriesId) return;

        setSaving(true);
        try {
            // Map formData back to database columns if needed (assuming API handles mapping or keys match)
            // The API route likely expects similar body structure or handles deviations
            const response = await fetch(`/api/video-series/${seriesId}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    // Only send fields that exist in table
                    niche: formData.niche,
                    language: formData.language,
                    voice_id: formData.voiceId,
                    background_music: formData.backgroundMusic,
                    video_style_id: formData.videoStyleId,
                    caption_style_id: formData.captionStyleId,
                    series_name: formData.seriesName,
                    duration: formData.duration,
                    platforms: formData.platforms,
                    publish_time: formData.publishTime
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Failed to update series');
            }

            // Success
            router.push('/dashboard');
            router.refresh(); // Refresh to update the list

        } catch (error: any) {
            console.error(error);
            alert(`Error updating series: ${error.message}`);
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[calc(100vh-120px)]">
                <Loader2 className="w-12 h-12 text-indigo-500 animate-spin" />
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto py-10 px-6">
            <div className="flex flex-col min-h-[calc(100vh-120px)]">
                {/* Header & Stepper */}
                <div className="mb-8">
                    <div className="flex items-center justify-between mb-6">
                        <h1 className="text-3xl font-bold text-white">Edit Series</h1>
                        <span className="text-slate-400 text-sm">ID: {seriesId}</span>
                    </div>
                    <CreationStepper activeStep={activeStep} />
                </div>

                {/* Dynamic Step Content - Reusing Create Components */}
                <div className="flex-1">
                    {activeStep === 1 && (
                        <NicheSelection
                            onNicheSelect={handleNicheSelect}
                            selectedNiche={formData.niche}
                        />
                    )}

                    {activeStep === 2 && (
                        <VoiceActorSelection
                            onSelectionChange={handleVoiceSelect}
                            selectedLanguage={formData.language}
                            selectedVoiceId={formData.voiceId}
                        />
                    )}

                    {activeStep === 3 && (
                        <BackgroundMusicSelection
                            onMusicSelect={handleMusicSelect}
                            selectedMusicUrl={formData.backgroundMusic}
                        />
                    )}

                    {activeStep === 4 && (
                        <VisualsSelection
                            onStyleSelect={handleStyleSelect}
                            selectedStyleId={formData.videoStyleId}
                        />
                    )}

                    {activeStep === 5 && (
                        <CaptionStyleSelection
                            onStyleSelect={handleCaptionSelect}
                            selectedStyleId={formData.captionStyleId}
                        />
                    )}

                    {activeStep === 6 && (
                        <SeriesDetails
                            formData={formData}
                            setFormData={setFormData}
                        />
                    )}
                </div>

                {/* Bottom Navigation */}
                <CreationBottomBar
                    onNext={activeStep === 6 ? handleUpdate : handleNext}
                    onBack={handleBack}
                    backVisible={activeStep > 1}
                    nextDisabled={isNextDisabled() || saving}
                    nextLabel={saving ? "Saving..." : (activeStep === 6 ? "Save Changes" : "Continue")}
                />
            </div>
        </div>
    );
}
