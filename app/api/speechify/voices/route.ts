import { NextResponse } from 'next/server';

export async function GET() {
    try {
        // Note: Using the public endpoint as described in some docs or requiring key.
        // If the user hasn't provided a key in env, we might hit limits or need one.
        // Assuming standard bearer token auth if key is present, otherwise trying public.
        const apiKey = process.env.SPEECHIFY_API_KEY;

        const headers: HeadersInit = {
            'Content-Type': 'application/json',
        };

        if (apiKey) {
            headers['Authorization'] = `Bearer ${apiKey}`;
        }

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

        try {
            const response = await fetch('https://api.sws.speechify.com/v1/voices', {
                headers,
                signal: controller.signal,
            });
            clearTimeout(timeoutId);

            if (!response.ok) {
                // Fallback or specific error handling
                const errorText = await response.text();
                console.error('Speechify API Error:', response.status, errorText);
                return NextResponse.json({ error: 'Failed to fetch voices' }, { status: response.status });
            }

            const data = await response.json();
            return NextResponse.json(data);
        } catch (error: any) {
            clearTimeout(timeoutId);
            if (error.name === 'AbortError') {
                return NextResponse.json({ error: 'Request timed out' }, { status: 504 });
            }
            throw error; // Re-throw to be caught by outer catch
        }
    } catch (error) {
        console.error('Error fetching voices:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
