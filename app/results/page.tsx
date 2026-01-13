'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Horoscope from '../components/Horoscope';
import LoadingSpinner from '../components/LoadingSpinner';

interface BirthdayData {
  month: number;
  day: number;
  zodiacSign: string;
  events: Array<{ year?: string; text: string }>;
  births: Array<{ year?: string; text: string }>;
  horoscope: {
    sign: string;
    description: string;
    luckyNumber?: string;
    luckyColor?: string;
    mood?: string;
    compatibility?: string;
  } | null;
}

const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

function ResultsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [data, setData] = useState<BirthdayData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const month = searchParams.get('month');
    const day = searchParams.get('day');

    if (!month || !day) {
      setError('Invalid date parameters');
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/birthday?month=${month}&day=${day}`);
        
        if (!response.ok) {
          throw new Error('Failed to fetch birthday information');
        }

        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [searchParams]);

  if (loading) {
    return (
      <main className="min-h-screen bg-navy-900 flex flex-col items-center justify-center px-4 py-8">
        <LoadingSpinner />
      </main>
    );
  }

  if (error || !data) {
    return (
      <main className="min-h-screen bg-navy-900 flex flex-col items-center justify-center px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-8 max-w-md w-full text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Error</h2>
          <p className="text-gray-600 mb-6">{error || 'Failed to load information'}</p>
          <button
            onClick={() => router.push('/')}
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
          >
            Go Back
          </button>
        </div>
      </main>
    );
  }

  const monthName = monthNames[data.month - 1];

  return (
    <main className="min-h-screen bg-navy-900 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <button
            onClick={() => router.push('/')}
            className="text-yellow-400 hover:text-yellow-300 font-semibold mb-4 inline-flex items-center"
          >
            ← Back to Home
          </button>
          <h1 className="text-3xl md:text-4xl font-bold text-yellow-400 mb-2">
            {monthName} {data.day}
          </h1>
          <p className="text-gray-200">Your birthday information</p>
        </div>

        <div className="space-y-6">
          <Horoscope horoscope={data.horoscope} />
          
          {/* Navigation Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => router.push(`/events?month=${data.month}&day=${data.day}`)}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-6 px-8 rounded-lg shadow-lg transition-all duration-200 transform hover:scale-105 flex flex-col items-center justify-center"
            >
              <svg className="w-12 h-12 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              <span className="text-xl">Historical Events</span>
              <span className="text-sm opacity-80 mt-1">Last 50 Years</span>
            </button>
            
            <button
              onClick={() => router.push(`/birthdays?month=${data.month}&day=${data.day}`)}
              className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-6 px-8 rounded-lg shadow-lg transition-all duration-200 transform hover:scale-105 flex flex-col items-center justify-center"
            >
              <svg className="w-12 h-12 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              <span className="text-xl">Famous Birthdays</span>
              <span className="text-sm opacity-80 mt-1">Last 50 Years</span>
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center px-4 py-8">
        <LoadingSpinner />
      </main>
    }>
      <ResultsContent />
    </Suspense>
  );
}
