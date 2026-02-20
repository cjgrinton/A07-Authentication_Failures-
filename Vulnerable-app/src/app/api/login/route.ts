import { NextResponse } from 'next/server';
import { users } from '@/lib/data';

export async function POST(request: Request) {
    const { username, password } = await request.json();

    // Find the user in our "database"
    const user = users.find(u => u.username === username);

    // VULNERABILITY: Account Enumeration
    // If we tell the user "Username not found", an attacker knows which usernames exist.
    if (!user) {
        return NextResponse.json({ error: "Username not found" }, { status: 401 });
    }

    if (user.password !== password) {
        return NextResponse.json({ error: "Incorrect password" }, { status: 401 });
    }

    // SUCCESSFUL LOGIN
    const response = NextResponse.json({ message: "Login successful!" });

    // VULNERABILITY: Insecure Session Management
    // 1. Missing 'httpOnly': JS can read this (document.cookie), making XSS deadly.
    // 2. Missing 'Secure': Token is sent over unencrypted HTTP.
    // 3. No Expiry: The session never expires, even if the browser closes.
    response.headers.set('Set-Cookie', `session_user=${user.username}; Path=/;`);

    return response;
}