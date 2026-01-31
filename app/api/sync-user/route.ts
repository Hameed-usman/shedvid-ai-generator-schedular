import { auth, currentUser } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-admin';

export async function POST() {
    const { userId } = await auth();
    const user = await currentUser();

    if (!userId || !user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        // Check if user exists
        const { data: existingUser } = await supabaseAdmin
            .from('users')
            .select('user_id')
            .eq('user_id', userId)
            .single();

        if (!existingUser) {
            // Insert new user
            const { error } = await supabaseAdmin.from('users').insert({
                user_id: userId,
                email: user.emailAddresses[0].emailAddress,
                name: `${user.firstName || ''} ${user.lastName || ''}`.trim(),
                credits: 3 // Default credits for new users
            });

            if (error) {
                console.error('Supabase Error:', error);
                return NextResponse.json({ error: error.message }, { status: 500 });
            }
        } else {
            // Optional: Update user details if needed (e.g. name/email change)
            const { error } = await supabaseAdmin
                .from('users')
                .update({
                    email: user.emailAddresses[0].emailAddress,
                    name: `${user.firstName || ''} ${user.lastName || ''}`.trim(),
                })
                .eq('user_id', userId);

            if (error) {
                console.error('Supabase Update Error:', error);
            }
        }

        return NextResponse.json({ success: true });
    } catch (err) {
        console.error('Sync Error:', err);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
