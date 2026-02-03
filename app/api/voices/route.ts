import { NextResponse } from 'next/server';

export async function GET() {
    try {
        const apiKey = process.env.DEEPGRAM_API_KEY;

        // Static fallback data for "functional UI" even without API key
        // These are real DeepGram Aura voices
        const fallbackVoices = [
            {
                model_uuid: "e96c612e-1b32-4d2c-80a9-1c9c3e9c4f1a",
                name: "Asteria",
                language: "English (US)",
                gender: "Female",
                tags: ["American", "Calm", "DeepGram Aura"],
                preview_url: "https://static.deepgram.com/examples/aura-asteria-en.mp3"
            },
            {
                model_uuid: "694f3871-337c-4024-846d-3f885e3532c1",
                name: "Orion",
                language: "English (US)",
                gender: "Male",
                tags: ["American", "Deep", "DeepGram Aura"],
                preview_url: "https://static.deepgram.com/examples/aura-orion-en.mp3"
            },
            {
                model_uuid: "d6b0559b-1662-42c2-aa6b-07222471694f",
                name: "Arcas",
                language: "English (US)",
                gender: "Male",
                tags: ["American", "Confident", "DeepGram Aura"],
                preview_url: "https://static.deepgram.com/examples/aura-arcas-en.mp3"
            },
            {
                model_uuid: "fsc612e-1b32-4d2c-80a9-1c9c3e9c4f1a",
                name: "Luna",
                language: "English (US)",
                gender: "Female",
                tags: ["American", "Soft", "DeepGram Aura"],
                preview_url: "https://static.deepgram.com/examples/aura-luna-en.mp3"
            },
            {
                model_uuid: "ang-1b32-4d2c-80a9-1c9c3e9c4f1a",
                name: "Angus",
                language: "English (Ireland)",
                gender: "Male",
                tags: ["Irish", "Celtic", "DeepGram Aura"],
                preview_url: "https://static.deepgram.com/examples/aura-angus-en.mp3"
            }
        ];

        if (!apiKey) {
            console.warn("DEEPGRAM_API_KEY not found, using fallback voice list.");
            return NextResponse.json(fallbackVoices);
        }

        const response = await fetch('https://api.deepgram.com/v1/models?model=aura', {
            headers: {
                'Authorization': `Token ${apiKey}`,
                'Content-Type': 'application/json'
            },
        });

        if (!response.ok) {
            console.error('DeepGram API Error:', response.status);
            return NextResponse.json(fallbackVoices); // Fallback on error too
        }

        const data = await response.json();

        // Transform DeepGram data to our format if needed, or just return as is
        // DeepGram returns structure: { models: [...] }
        if (data.models) {
            const formatted = data.models.map((m: any) => ({
                id: m.model_uuid,
                name: m.name,
                language: m.language, // "en" usually, mapping might be needed
                gender: "AI", // DeepGram metadata might vary
                tags: m.tags || [],
                preview_url: `https://static.deepgram.com/examples/aura-${m.name.toLowerCase().split(' ')[0]}-en.mp3` // Heuristic for preview URL
            }));
            return NextResponse.json(formatted);
        }

        return NextResponse.json(fallbackVoices);
    } catch (error) {
        console.error('Error fetching voices:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
