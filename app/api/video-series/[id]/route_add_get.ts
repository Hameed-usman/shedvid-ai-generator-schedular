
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
