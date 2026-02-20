import { cookies } from 'next/headers';

export default async function ApprovalPage() {
    const cookieStore = cookies();
    const rememberCookie = (await cookieStore).get('remember_user')?.value;

    // Attempt to decode the Base64 cookie
    let decodedUser = "";
    if (rememberCookie) {
        try {
            decodedUser = Buffer.from(rememberCookie, 'base64').toString();
        } catch (e) {
            decodedUser = "error";
        }
    }

    // THE FLAG: Only shown if the student successfully impersonates 'superadmin'
    if (decodedUser === 'superadmin') {
        return (
            <div className="p-6 bg-yellow-50 border-2 border-yellow-400 rounded-lg">
                <h1 className="text-2xl font-bold text-yellow-800">⚠️ Restricted Admin View</h1>
                <p className="mt-4 text-lg">Congratulations! You have bypassed the authentication check.</p>
                <div className="mt-6 p-4 bg-black text-green-400 font-mono rounded">
                    FLAG: {`{A07_REVERSE_ENGINEER_2026}`}
                </div>
            </div>
        );
    }

    return (
        <div className="p-6 text-center">
            <h1 className="text-2xl font-bold text-red-600">Access Denied</h1>
            <p className="text-gray-600">You must be logged in as 'superadmin' to view this dashboard.</p>
            <p className="mt-2 text-sm italic">Current User: {decodedUser || "None"}</p>
        </div>
    );
}