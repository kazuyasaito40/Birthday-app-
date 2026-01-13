'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import LoadingSpinner from '../components/LoadingSpinner';

interface HistoricalEvent {
  year?: string;
  text: string;
  image?: string;
}

const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

function EventsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [events, setEvents] = useState<HistoricalEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [month, setMonth] = useState<number>(0);
  const [day, setDay] = useState<number>(0);

  useEffect(() => {
    const monthParam = searchParams.get('month');
    const dayParam = searchParams.get('day');

    if (!monthParam || !dayParam) {
      setError('Invalid date parameters');
      setLoading(false);
      return;
    }

    const m = parseInt(monthParam);
    const d = parseInt(dayParam);
    setMonth(m);
    setDay(d);

    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/birthday?month=${monthParam}&day=${dayParam}`);
        
        if (!response.ok) {
          throw new Error('Failed to fetch birthday information');
        }

        const result = await response.json();
        
        // Filter for last 50 years and get the 5 most recent
        const currentYear = new Date().getFullYear();
        const fiftyYearsAgo = currentYear - 50;
        
        const recentEvents = result.events
          .filter((event: HistoricalEvent) => {
            if (!event.year) return false;
            const year = parseInt(event.year);
            return year >= fiftyYearsAgo && year <= currentYear;
          })
          .sort((a: HistoricalEvent, b: HistoricalEvent) => {
            const yearA = parseInt(a.year || '0');
            const yearB = parseInt(b.year || '0');
            return yearB - yearA; // Sort descending (most recent first)
          })
          .slice(0, 5);

        setEvents(recentEvents);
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

  if (error) {
    return (
      <main className="min-h-screen bg-navy-900 flex flex-col items-center justify-center px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-8 max-w-md w-full text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Error</h2>
          <p className="text-gray-600 mb-6">{error}</p>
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

  const monthName = monthNames[month - 1];

  return (
    <main className="min-h-screen bg-navy-900 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <button
            onClick={() => router.push(`/results?month=${month}&day=${day}`)}
            className="text-yellow-400 hover:text-yellow-300 font-semibold mb-4 inline-flex items-center"
          >
            ← Back to Results
          </button>
          <h1 className="text-3xl md:text-4xl font-bold text-yellow-400 mb-2">
            Historical Events
          </h1>
          <p className="text-gray-200">Top 5 events from the last 50 years on {monthName} {day}</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          {events.length === 0 ? (
            <div className="text-center py-8">
              <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-gray-600 text-lg">No recent historical events found for this date.</p>
              <p className="text-gray-500 text-sm mt-2">Check back later or try a different date.</p>
            </div>
          ) : (
            <ul className="space-y-6">
              {events.map((event, index) => (
                <li key={index} className="border-l-4 border-blue-500 pl-4 py-2">
                  <div className="flex items-start gap-4">
                    {event.image ? (
                      <img 
                        src={event.image} 
                        alt="Event" 
                        className="w-20 h-20 rounded-lg object-cover flex-shrink-0 border-4 border-blue-200"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                          const yearBadge = e.currentTarget.nextElementSibling;
                          if (yearBadge) yearBadge.classList.remove('hidden');
                        }}
                      />
                    ) : null}
                    <span className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 text-blue-600 font-bold flex-shrink-0 ${event.image ? 'hidden' : ''}`}>
                      {event.year}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-gray-800 text-lg leading-relaxed flex-1">{event.text}</p>
                        {event.image && (
                          <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-blue-100 text-blue-600 font-semibold text-sm flex-shrink-0">
                            {event.year}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </main>
  );
}

export default function EventsPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen bg-navy-900 flex flex-col items-center justify-center px-4 py-8">
        <LoadingSpinner />
      </main>
    }>
      <EventsContent />
    </Suspense>
  );
}
