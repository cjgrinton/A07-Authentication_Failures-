// lib/session.ts
import { cookies } from 'next/headers';

export async function createSession(username: string) {
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour from now

    // HARDENING: Setting secure cookie attributes
    //
    (await
        // HARDENING: Setting secure cookie attributes
        //
        cookies()).set('session_id', username, {
            httpOnly: true, // Stops Method B: Session Hijacking (JS can't read this)
            secure: true,   // Only sent over HTTPS
            sameSite: 'strict', // Prevents CSRF attacks
            expires: expiresAt, // Implements proper session timeout
            path: '/',
        });
}