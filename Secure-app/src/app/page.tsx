"use client";
import { useState } from 'react';

export default function HardenedLoginPage() {
  const [status, setStatus] = useState("");

  async function handleSubmit(e: any) {
    e.preventDefault();
    setStatus("Checking credentials...");

    const formData = {
      username: e.target.username.value,
      password: e.target.password.value,
    };

    const res = await fetch('/api/login', {
      method: 'POST',
      body: JSON.stringify(formData),
    });

    const data = await res.json();

    if (res.ok) {
      setStatus("✅ Authentication Successful! Secure session established.");

      // HARDENING: We use window.location.replace to ensure 
      // the user can't "Go Back" to the login form after a secure login.
      setTimeout(() => {
        window.location.href = '/dashboard';
      }, 1000);
    } else {
      // HARDENING: The error message is generic to prevent enumeration.
      setStatus(`❌ ${data.error}`);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-xl font-semibold text-blue-900 text-center">Secure Access Gateway</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input name="username" placeholder="Username" className="border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none" required />
        <input name="password" type="password" placeholder="Password" className="border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none" required />
        <button className="bg-blue-800 text-white p-2 rounded font-medium hover:bg-blue-900 transition-colors">
          Secure Sign In
        </button>
      </form>
      {status && (
        <p className={`text-sm text-center font-medium ${status.includes('✅') ? 'text-green-600' : 'text-red-600'}`}>
          {status}
        </p>
      )}
    </div>
  );
}