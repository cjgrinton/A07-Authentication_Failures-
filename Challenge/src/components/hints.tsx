"use client";
import { useState } from 'react';

export default function Hints() {
    const [hintLevel, setHintLevel] = useState(0);

    const hints = [
        "Hint 1: Check your browser's 'Application' tab. Do you see any new cookies after logging in as 'employee'?",
        "Hint 2: Look at the value of 'remember_user'. It ends with an '=' sign, which is a classic indicator of Base64 encoding.",
        "Hint 3: Use the browser Console! You can decode strings using `atob('string_here')` and encode them using `btoa('string_here')`.",
        "Hint 4: The server decodes that cookie to check your identity. Try encoding 'superadmin' and replacing the cookie value in the Application tab!"
    ];

    return (
        <div className="mt-8 p-4 border-t-2 border-dashed border-gray-300">
            <h3 className="font-bold text-gray-700 mb-2">Need a hand?</h3>

            {hintLevel < hints.length && (
                <button
                    onClick={() => setHintLevel(hintLevel + 1)}
                    className="bg-amber-500 text-white px-3 py-1 rounded text-sm hover:bg-amber-600 transition-colors"
                >
                    {hintLevel === 0 ? "Show First Hint" : "Show Next Hint"}
                </button>
            )}

            <div className="mt-4 space-y-2">
                {hints.slice(0, hintLevel).map((hint, index) => (
                    <p key={index} className="text-sm bg-amber-50 p-2 rounded border border-amber-200">
                        <strong>Hint {index + 1}:</strong> {hint}
                    </p>
                ))}
            </div>
            {hintLevel > 0 && (
                <p className="text-xs text-gray-400 mt-2 italic">
                    Note: /admin/approval
                </p>
            )}
        </div>
    );
}