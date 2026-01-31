'use client';

import { useUser } from '@clerk/nextjs';
import { useEffect } from 'react';

export default function UserSync() {
    const { isSignedIn, user } = useUser();

    useEffect(() => {
        if (isSignedIn && user) {
            // Call the sync API
            fetch('/api/sync-user', { method: 'POST' })
                .then((res) => {
                    if (!res.ok) console.error('Failed to sync user');
                })
                .catch((err) => console.error('Error syncing user:', err));
        }
    }, [isSignedIn, user]);

    return null; // This component doesn't render anything
}
