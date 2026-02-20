"use client";
import { useState, useEffect } from 'react';

export default function LoginPage() {
  const [status, setStatus] = useState("");

  // This checks for the cookie every time the page loads
  useEffect(() => {
    if (document.cookie.includes("session_user=admin")) {
      window.location.href = '/dashboard';
    }
  }, []);

  async function handleSubmit(e: any) {
    e.preventDefault();
    const formData = {
      username: e.target.username.value,
      password: e.target.password.value,
    };

    const res = await fetch('/api/login', {
      method: 'POST',
      body: JSON.stringify(formData),
    });

    const data = await res.json();

    // Inside your handleSubmit function:
    if (res.ok) {
      setStatus("✅ Success! Redirecting...");
      // Use window.location to refresh the page state and go to dashboard
      window.location.href = '/dashboard';
    } else {
      setStatus(`❌ Error: ${data.error}`);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-xl font-semibold">User Login</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input name="username" placeholder="Username" className="border p-2 rounded" required />
        <input name="password" type="password" placeholder="Password" className="border p-2 rounded" required />
        <button className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
          Sign In
        </button>
      </form>
      {status && <p className="text-sm font-medium">{status}</p>}
    </div>
  );
}