import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!.trim();
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!.trim();

if (!supabaseUrl || !supabaseServiceRoleKey) {
    console.warn('Supabase URL or Service Role Key is missing. Check your .env.local file.');
}

console.log('--- Debugging Supabase Admin ---');
console.log('URL:', supabaseUrl);
console.log('Key Length:', supabaseServiceRoleKey?.length);
console.log('Key Start:', supabaseServiceRoleKey?.substring(0, 5));
console.log('--------------------------------');

// Note: This client has admin privileges. Use with caution.
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceRoleKey, {
    auth: {
        autoRefreshToken: false,
        persistSession: false
    }
});
