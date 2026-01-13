'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import LoadingSpinner from '../components/LoadingSpinner';

interface FamousBirthday {
  year?: string;
  text: string;
  image?: string;
}

const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

function BirthdaysContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [birthdays, setBirthdays] = useState<FamousBirthday[]>([]);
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
        
        const recentBirthdays = result.births
          .filter((birth: FamousBirthday) => {
            if (!birth.year) return false;
            const year = parseInt(birth.year);
            return year >= fiftyYearsAgo && year <= currentYear;
          })
          .sort((a: FamousBirthday, b: FamousBirthday) => {
            const yearA = parseInt(a.year || '0');
            const yearB = parseInt(b.year || '0');
            return yearB - yearA; // Sort descending (most recent first)
          })
          .slice(0, 5);

        setBirthdays(recentBirthdays);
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
            Famous Birthdays
          </h1>
          <p className="text-gray-200">Top 5 famous people born in the last 50 years on {monthName} {day}</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          {birthdays.length === 0 ? (
            <div className="text-center py-8">
              <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <p className="text-gray-600 text-lg">No recent famous birthdays found for this date.</p>
              <p className="text-gray-500 text-sm mt-2">Check back later or try a different date.</p>
            </div>
          ) : (
            <ul className="space-y-6">
              {birthdays.map((birthday, index) => (
                <li key={index} className="border-l-4 border-purple-500 pl-4 py-2">
                  <div className="flex items-start gap-4">
                    {birthday.image ? (
                      <img 
                        src={birthday.image} 
                        alt="Person" 
                        className="w-20 h-20 rounded-full object-cover flex-shrink-0 border-4 border-purple-200"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                          const yearBadge = e.currentTarget.nextElementSibling;
                          if (yearBadge) yearBadge.classList.remove('hidden');
                        }}
                      />
                    ) : null}
                    <span className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-purple-100 text-purple-600 font-bold flex-shrink-0 ${birthday.image ? 'hidden' : ''}`}>
                      {birthday.year}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-gray-800 text-lg leading-relaxed flex-1">{birthday.text}</p>
                        {birthday.image && (
                          <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-purple-100 text-purple-600 font-semibold text-sm flex-shrink-0">
                            {birthday.year}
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

export default function BirthdaysPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen bg-navy-900 flex flex-col items-center justify-center px-4 py-8">
        <LoadingSpinner />
      </main>
    }>
      <BirthdaysContent />
    </Suspense>
  );
}
