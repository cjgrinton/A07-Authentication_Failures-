"use client";

export default function HardenedDashboard() {
    async function handleLogout() {
        await fetch('/api/logout', { method: 'POST' });
        window.location.href = '/';
    }

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold text-green-600">Secure Environment</h1>
            <p>This session is protected by HttpOnly cookies.</p>

            {/* HARDENING: Proper session invalidation */}
            <button
                onClick={handleLogout}
                className="mt-4 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
                Logout
            </button>
        </div>
    );
}