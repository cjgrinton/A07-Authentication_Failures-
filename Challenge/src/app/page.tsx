"use client";
import { useState } from 'react';
import Hints from '@/components/hints';

export default function ChallengeLoginPage() {
  const [status, setStatus] = useState("");

  async function handleLogin(e: any) {
    e.preventDefault();
    const res = await fetch('/api/login', {
      method: 'POST',
      body: JSON.stringify({
        username: e.target.username.value,
        password: e.target.password.value,
        rememberMe: e.target.remember.checked
      }),
    });

    if (res.ok) {
      setStatus("✅ Success! Session established. Try to find the Admin Approval page.");
    } else {
      // Maintaining the generic error message as a "Better" practice even in a vulnerable app
      setStatus("❌ Error: Invalid credentials.");
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="text-center mb-2">
        <h2 className="text-xl font-bold text-blue-900">SecureCorp Portal v2.5 (Beta)</h2>
        <p className="text-xs text-gray-500 italic">Authentication Gateway - Internal Use Only</p>
      </div>

      {/* THE LOGIN BOX (Matching the previous designs) */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Username</label>
            <input
              name="username"
              type="text"
              className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="e.g. employee"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
              name="password"
              type="password"
              className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="••••••••"
            />
          </div>

          <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
            <input type="checkbox" name="remember" className="rounded border-gray-300" />
            Remember Me
          </label>

          <button className="w-full bg-blue-600 text-white py-2 rounded font-semibold hover:bg-blue-700 transition-colors">
            Sign In
          </button>
        </form>

        {status && (
          <p className={`text-center text-sm mt-4 font-medium ${status.includes('✅') ? 'text-green-600' : 'text-red-600'}`}>
            {status}
          </p>
        )}
      </div>

      {/* HINT SYSTEM (Reset on refresh as requested) */}
      <Hints />
    </div>
  );
}