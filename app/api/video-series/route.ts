
import { auth, currentUser } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase'; // Using client for simpler operations if RLS is set, but admin might be safer if RLS is strict

export async function GET(req: Request) {
    const { userId } = await auth();

    if (!userId) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { data, error } = await supabase
            .from('video_series_forms')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Supabase Fetch Error:', error);
            return NextResponse.json({ error: error.message }, { status: 500 });
        }

        return NextResponse.json({ success: true, data }, { status: 200 });

    } catch (error) {
        console.error('Series Fetch API Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    const { userId } = await auth();

    if (!userId) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const body = await req.json();

        // Destructure and validate required fields
        const {
            niche,
            language,
            voiceId,
            backgroundMusic,
            videoStyleId,
            captionStyleId,
            seriesName,
            duration,
            platforms,
            publishTime
        } = body;

        // Basic server-side validation
        if (!niche || !language || !voiceId || !backgroundMusic || !videoStyleId || !captionStyleId || !seriesName || !platforms) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const { data, error } = await supabase
            .from('video_series_forms')
            .insert({
                user_id: userId,
                niche,
                language,
                voice_id: voiceId,
                background_music: backgroundMusic,
                video_style_id: videoStyleId,
                caption_style_id: captionStyleId,
                series_name: seriesName,
                duration,
                platforms,
                publish_time: publishTime
            })
            .select();

        if (error) {
            console.error('Supabase Series Creation Error:', error);
            return NextResponse.json({ error: error.message }, { status: 500 });
        }

        return NextResponse.json({ success: true, data }, { status: 201 });

    } catch (error) {
        console.error('Series API Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
