import { NextResponse } from 'next/server';
import { createSession } from '@/lib/session';

// MOCK RATE LIMITER (In memory for the demo)
let loginAttempts: Record<string, number> = {};

export async function POST(request: Request) {
    const { username, password } = await request.json();
    const ip = request.headers.get('x-forwarded-for') || 'unknown';

    // HARDENING: Rate Limiting
    if (loginAttempts[ip] > 5) {
        return NextResponse.json(
            { error: "Too many attempts. Please try again later." },
            { status: 429 }
        );
    }

    // HARDENING: Use a generic error message for all failures 
    // This prevents "Account Enumeration"
    const genericError = "Invalid username or password.";

    if (username === 'admin' && password === 'ComplexPass!2026') {
        loginAttempts[ip] = 0; // Reset attempts on success
        await createSession(username);
        return NextResponse.json({ message: "Success" });
    }

    // Increment failed attempts
    loginAttempts[ip] = (loginAttempts[ip] || 0) + 1;
    return NextResponse.json({ error: genericError }, { status: 401 });
}