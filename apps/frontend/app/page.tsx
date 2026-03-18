'use client';

import { useEffect, useState } from 'react';
import { fetchBackendHealth } from '@/lib/api';

export default function Home() {
  const [backendStatus, setBackendStatus] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const checkBackend = async () => {
      try {
        const data = await fetchBackendHealth();
        setBackendStatus(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to connect to backend');
        setBackendStatus(null);
      } finally {
        setLoading(false);
      }
    };

    checkBackend();
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="w-full max-w-md">
        <h1 className="text-4xl font-bold mb-8 text-center text-blue-600">
          TipJar 🍷
        </h1>

        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Backend Status</h2>

          {loading && (
            <p className="text-gray-600">Checking backend connection...</p>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 rounded p-4 text-red-800">
              <p className="font-semibold">❌ Connection Error</p>
              <p className="text-sm mt-1">{error}</p>
            </div>
          )}

          {backendStatus && (
            <div className="bg-green-50 border border-green-200 rounded p-4">
              <p className="font-semibold text-green-800">✅ Connected</p>
              <ul className="text-sm mt-2 space-y-1 text-gray-700">
                <li>Status: {backendStatus.status}</li>
                <li>Message: {backendStatus.message}</li>
                <li>Time: {new Date(backendStatus.timestamp).toLocaleTimeString()}</li>
              </ul>
            </div>
          )}
        </div>

        <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
          <h3 className="font-semibold mb-2">Running Services</h3>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>✓ Frontend: http://localhost:3000</li>
            <li>✓ Backend: http://localhost:3001</li>
            <li>✓ Database: PostgreSQL @ localhost:5432</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
