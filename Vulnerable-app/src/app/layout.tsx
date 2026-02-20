import type { Metadata } from "next";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 min-h-screen flex flex-col items-center justify-center">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-blue-900">SecureCorp Internal Portal</h1>
          <p className="text-gray-600">Authentication Gateway v2.4</p>
        </header>
        <main className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
          {children}
        </main>
      </body>
    </html>
  );
}
