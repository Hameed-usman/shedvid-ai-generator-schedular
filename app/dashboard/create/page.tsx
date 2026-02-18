"use client"

import React, { useState, useEffect } from 'react';
import CreationStepper from './_components/CreationStepper';
import CreationBottomBar from './_components/CreationBottomBar';
import NicheSelection from './_components/NicheSelection';
import VoiceActorSelection from './_components/VoiceActorSelection';
import BackgroundMusicSelection from './_components/BackgroundMusicSelection';
import VisualsSelection from './_components/VisualsSelection';
import CaptionStyleSelection from './_components/CaptionStyleSelection';
import SeriesDetails from './_components/SeriesDetails';

export default function CreateNewSeriesPage() {
    const [activeStep, setActiveStep] = useState(1);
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

    // Load from localStorage on mount
    useEffect(() => {
        const saved = localStorage.getItem('vidmaxx-form-data');
        if (saved) {
            setFormData(JSON.parse(saved));
        }
    }, []);

    // Save to localStorage on change
    useEffect(() => {
        localStorage.setItem('vidmaxx-form-data', JSON.stringify(formData));
    }, [formData]);


    const handleNext = () => {
        // Save to DB or Context if needed here, for now just local state navigation
        setActiveStep((prev) => Math.min(prev + 1, 6));
    };

    const handleBack = () => {
        setActiveStep((prev) => Math.max(prev - 1, 1));
    };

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

    // Validation to enable/disable Next button
    const isNextDisabled = () => {
        if (activeStep === 1) return !formData.niche;
        if (activeStep === 2) return !formData.language || !formData.voiceId;
        if (activeStep === 3) return !formData.backgroundMusic;
        if (activeStep === 4) return !formData.videoStyleId;
        if (activeStep === 5) return !formData.captionStyleId;
        if (activeStep === 6) return !formData.seriesName || !formData.duration || !formData.platforms?.length || !formData.publishTime;
        return false;
    };

    const [loading, setLoading] = useState(false);

    const handleSchedule = async () => {
        setLoading(true);
        try {
            const response = await fetch('/api/video-series', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Failed to create series');
            }

            // Success
            // Use window.location for hard reload or router.push if using router hook (need to import useRouter)
            // Ideally we should import { useRouter } from 'next/navigation' at the top
            // But preserving existing patterns, let's use router if available, or window.location as fallback
            // Adding a simple toast or alert before redirect

            // Clear local storage
            localStorage.removeItem('vidmaxx-form-data');

            window.location.href = '/dashboard';
        } catch (error: any) {
            console.error(error);
            alert(`Error scheduling series: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto py-10 px-6">
            <div className="flex flex-col min-h-[calc(100vh-120px)]">
                {/* Header & Stepper */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-white mb-6">Create New Series</h1>
                    <CreationStepper activeStep={activeStep} />
                </div>

                {/* Dynamic Step Content */}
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

                    {/* Placeholder for future steps */}
                    {activeStep > 6 && (
                        <div className="text-center py-20 text-slate-500">
                            <h3 className="text-xl">Step {activeStep} Coming Soon...</h3>
                        </div>
                    )}
                </div>

                {/* Reusable Bottom Navigation */}
                <CreationBottomBar
                    onNext={activeStep === 6 ? handleSchedule : handleNext}
                    onBack={handleBack}
                    backVisible={activeStep > 1}
                    nextDisabled={isNextDisabled() || loading}
                    nextLabel={loading ? "Scheduling..." : (activeStep === 6 ? "Schedule" : "Continue")}
                />
            </div>
        </div>
    );
}
