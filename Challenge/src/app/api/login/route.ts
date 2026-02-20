import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    const { username, password, rememberMe } = await request.json();

    // Basic check for the provided 'employee' account
    if (username === 'employee' && password === 'password123') {
        const response = NextResponse.json({ message: "Welcome, Employee" });

        if (rememberMe) {
            // VULNERABILITY: Sensitive data stored in a reversible encoding (Base64)
            //
            const encodedValue = Buffer.from(username).toString('base64');

            // We set this as a standard cookie (NOT httpOnly) so students can see/edit it
            response.headers.append('Set-Cookie', `remember_user=${encodedValue}; Path=/;`);
        }

        return response;
    }

    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
}