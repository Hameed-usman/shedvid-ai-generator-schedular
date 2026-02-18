import { auth } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { userId } = await auth();

    if (!userId) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { id } = await params;

        const { data: series, error } = await supabase
            .from('video_series_forms')
            .select('*')
            .eq('id', id)
            .single();

        if (error || !series) {
            return NextResponse.json({ error: 'Series not found' }, { status: 404 });
        }

        if (series.user_id !== userId) {
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
        }

        return NextResponse.json({ success: true, data: series }, { status: 200 });

    } catch (error) {
        console.error('Series Fetch Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function PATCH(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { userId } = await auth();

    if (!userId) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { id } = await params;
        const body = await req.json();

        // First verify ownership
        const { data: existingSeries, error: fetchError } = await supabase
            .from('video_series_forms')
            .select('user_id')
            .eq('id', id)
            .single();

        if (fetchError || !existingSeries) {
            return NextResponse.json({ error: 'Series not found' }, { status: 404 });
        }

        if (existingSeries.user_id !== userId) {
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
        }

        // Update the series
        const { data, error } = await supabase
            .from('video_series_forms')
            .update(body)
            .eq('id', id)
            .select();

        if (error) {
            console.error('Supabase Update Error:', error);
            return NextResponse.json({ error: error.message }, { status: 500 });
        }

        return NextResponse.json({ success: true, data }, { status: 200 });

    } catch (error) {
        console.error('Series Update API Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function DELETE(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { userId } = await auth();

    if (!userId) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { id } = await params;

        // First verify ownership
        const { data: existingSeries, error: fetchError } = await supabase
            .from('video_series_forms')
            .select('user_id')
            .eq('id', id)
            .single();

        if (fetchError || !existingSeries) {
            return NextResponse.json({ error: 'Series not found' }, { status: 404 });
        }

        if (existingSeries.user_id !== userId) {
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
        }

        // Delete the series
        const { error } = await supabase
            .from('video_series_forms')
            .delete()
            .eq('id', id);

        if (error) {
            console.error('Supabase Delete Error:', error);
            return NextResponse.json({ error: error.message }, { status: 500 });
        }

        return NextResponse.json({ success: true }, { status: 200 });

    } catch (error) {
        console.error('Series Delete API Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
