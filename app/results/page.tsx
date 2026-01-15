'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import LoadingSpinner from '../components/LoadingSpinner';
import { getZodiacImage, getZodiacImageAlt } from '../lib/zodiacAssets';
import { getZodiacTemplate } from '../lib/zodiacTemplates';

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
  summary: string;
}

const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

function getOrdinalSuffix(day: number): string {
  if (day >= 11 && day <= 13) {
    return 'th';
  }
  const lastDigit = day % 10;
  if (lastDigit === 1) return 'st';
  if (lastDigit === 2) return 'nd';
  if (lastDigit === 3) return 'rd';
  return 'th';
}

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
  const dateLabel = `${monthName} ${data.day}${getOrdinalSuffix(data.day)}`;
  const signLabel = data.zodiacSign.charAt(0).toUpperCase() + data.zodiacSign.slice(1);
  const zodiacImage = getZodiacImage(data.zodiacSign, data.month);
  const zodiacAlt = getZodiacImageAlt(data.zodiacSign, data.month);
  const template = getZodiacTemplate(data.zodiacSign);

  return (
    <main className="min-h-screen bg-[#f9f5ec] py-10 px-4 text-[#2b1c12]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <button
            onClick={() => router.push('/')}
            className="text-[#a5742b] hover:text-[#8e5f1c] font-semibold mb-4 inline-flex items-center"
          >
            ← Back to Home
          </button>
        </div>

        <div className="grid lg:grid-cols-[360px_1fr] gap-10">
          <div className="space-y-6">
            <div className="bg-white rounded-lg border border-[#e6d7b8] p-6 shadow-sm">
              <div className="flex flex-col items-center text-center gap-4">
                <Image
                  src={zodiacImage}
                  alt={zodiacAlt}
                  width={220}
                  height={220}
                  priority
                />
                <div className="text-[#a5742b] font-semibold uppercase tracking-[0.2em] text-sm">
                  {signLabel}
                </div>
                <div className="text-[#a5742b] text-xs tracking-wide">
                  {template.dateRange}
                </div>
              </div>
            </div>

            <div className="bg-[#a5742b] text-[#f8f1e1] rounded-lg border border-[#7a4f1a] p-6 shadow-sm">
              <h3 className="font-serif text-2xl mb-4">{template.title}</h3>
              <div className="space-y-2 text-sm leading-relaxed">
                <p>
                  <span className="font-semibold">Planetary Influences:</span> Ruling planet: {template.rulingPlanet}. Personal planets: {template.personalPlanets}.
                </p>
                <p>
                  <span className="font-semibold">Virtues:</span> {template.virtues}
                </p>
                <p>
                  <span className="font-semibold">Vices:</span> {template.vices}
                </p>
                <p>
                  <span className="font-semibold">Careers:</span> {template.careers}
                </p>
                <p>
                  <span className="font-semibold">Skills & Aptitudes:</span> {template.skills}
                </p>
                <p>
                  <span className="font-semibold">Compatible With:</span> {template.compatibleWith}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="font-serif text-4xl md:text-5xl text-[#2b1c12]">{dateLabel}</h1>
              {(data.summary || data.horoscope?.description) && (
                <div className="space-y-3">
                  <p className="text-lg leading-relaxed text-[#2b1c12] font-serif">
                    {data.summary || data.horoscope?.description || 'Your birthday information'}
                  </p>
                </div>
              )}
              {template.secondParagraph && (
                <p className="text-lg leading-relaxed text-[#2b1c12] font-serif">
                  {template.secondParagraph}
                </p>
              )}
            </div>

            {template.motto && (
              <div className="text-center border-t-2 border-[#a5742b] pt-6 mt-6">
                <p className="font-serif text-lg text-[#2b1c12] mb-2 uppercase tracking-wide">Motto</p>
                <p className="font-serif text-3xl text-[#a5742b] font-bold italic">{template.motto}</p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                onClick={() => router.push(`/events?month=${data.month}&day=${data.day}`)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-5 px-6 rounded-lg shadow-lg transition-all duration-200 transform hover:scale-105 flex flex-col items-center justify-center"
              >
                <svg className="w-10 h-10 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                <span className="text-lg">Historical Events</span>
                <span className="text-sm opacity-80 mt-1">Last 50 Years</span>
              </button>

              <button
                onClick={() => router.push(`/birthdays?month=${data.month}&day=${data.day}`)}
                className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-5 px-6 rounded-lg shadow-lg transition-all duration-200 transform hover:scale-105 flex flex-col items-center justify-center"
              >
                <svg className="w-10 h-10 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                <span className="text-lg">Famous Birthdays</span>
                <span className="text-sm opacity-80 mt-1">Last 50 Years</span>
              </button>
            </div>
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
