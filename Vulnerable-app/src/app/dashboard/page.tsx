import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export default async function Dashboard() {
    const cookieStore = cookies();
    const sessionUser = (await cookieStore).get('session_user');

    // If the cookie isn't there, send them back to login
    if (!sessionUser || sessionUser.value !== 'admin') {
        redirect('/');
    }

    return (
        <div className="space-y-4">
            <div className="bg-green-50 border-l-4 border-green-500 p-4">
                <h2 className="text-lg font-bold text-green-800">
                    Welcome back, {sessionUser.value}!
                </h2>
                <p className="text-sm text-green-700">Access Level: Internal Employee</p>
            </div>

            <div className="border rounded-md p-4 bg-gray-50">
                <h3 className="font-semibold mb-2 text-gray-700">Sensitive Internal Data:</h3>
                <h4>Welcome to the Secret Admin Panel</h4>
                <p>If you see this, the cookie manipulation worked!</p>
            </div>

            <button className="text-sm text-blue-600 underline">Logout (Coming Soon)</button>
        </div>
    );
}