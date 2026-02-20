import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST() {
    // HARDENING: Destroy the session cookie by setting its expiry to the past
    //
    (await
        // HARDENING: Destroy the session cookie by setting its expiry to the past
        //
        cookies()).delete('session_id');

    return NextResponse.json({ message: "Logged out successfully" });
}