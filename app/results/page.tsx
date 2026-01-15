'use client';

import { useEffect, useState, Suspense, useRef } from 'react';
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
  const lastFetchedRef = useRef<string>('');

  useEffect(() => {
    const month = searchParams.get('month');
    const day = searchParams.get('day');

    if (!month || !day) {
      setError('Invalid date parameters');
      setLoading(false);
      return;
    }

    const dateKey = `${month}-${day}`;
    
    // Prevent duplicate fetches for the same date
    if (lastFetchedRef.current === dateKey && data) {
      setLoading(false);
      return;
    }

    let isMounted = true;
    let abortController = new AbortController();

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(`/api/birthday?month=${month}&day=${day}`, {
          signal: abortController.signal
        });
        
        if (!response.ok) {
          throw new Error('Failed to fetch birthday information');
        }

        const result = await response.json();
        
        if (isMounted) {
          setData(result);
          lastFetchedRef.current = dateKey;
        }
      } catch (err) {
        if (isMounted && err instanceof Error && err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false;
      abortController.abort();
    };
  }, [searchParams]);

  if (loading) {
    return (
      <main className="min-h-screen bg-black flex flex-col items-center justify-center px-4 py-8">
        <LoadingSpinner />
      </main>
    );
  }

  if (error || !data) {
    return (
      <main className="min-h-screen bg-black flex flex-col items-center justify-center px-4 py-8">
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
  
  // Get description - FORCE it to always have a value
  const description = (() => {
    const s = data.summary?.trim();
    const h = data.horoscope?.description?.trim();
    if (s && s.length > 0) return s;
    if (h && h.length > 0) return h;
    return 'Discover your unique birthday insights and what the stars reveal about your special day.';
  })();
  
  // Get motto - FORCE it to always have a value
  const motto = template?.motto || 'Live with purpose';

  return (
    <main className="min-h-screen bg-[#f9f5ec] py-6 sm:py-10 px-4 text-[#2b1c12] overflow-x-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="mb-4 sm:mb-6">
          <button
            onClick={() => router.push('/')}
            className="text-[#a5742b] hover:text-[#8e5f1c] font-semibold mb-4 inline-flex items-center text-sm sm:text-base"
          >
            ← Back to Home
          </button>
        </div>

        <div className="grid lg:grid-cols-[360px_1fr] gap-6 sm:gap-10">
          {/* Left Column - Zodiac Info */}
          <div className="space-y-4 sm:space-y-6 order-2 lg:order-1">
            <div className="bg-white rounded-lg border border-[#e6d7b8] p-4 sm:p-6 shadow-sm">
              <div className="flex flex-col items-center text-center gap-4">
                <Image
                  src={zodiacImage}
                  alt={zodiacAlt}
                  width={220}
                  height={220}
                  priority
                  className="w-auto h-auto max-w-full"
                />
              </div>
            </div>

            <div className="bg-[#a5742b] text-[#f8f1e1] rounded-lg border border-[#7a4f1a] p-4 sm:p-6 shadow-sm">
              <h3 className="font-serif text-xl sm:text-2xl mb-4">{template.title}</h3>
              <div className="space-y-2 text-xs sm:text-sm leading-relaxed">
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

          {/* Right Column - Main Content */}
          <div className="space-y-4 sm:space-y-6 order-1 lg:order-2">
            <div className="space-y-4">
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#2b1c12]">{dateLabel}</h1>
              
              {/* Description Section */}
              <div className="bg-white rounded-lg p-4 sm:p-6 border border-[#e6d7b8] shadow-sm">
                <p className="text-base sm:text-lg leading-relaxed text-[#2b1c12] font-serif">
                  {description}
                </p>
              </div>
            </div>

            {/* Motto Section */}
            <div className="text-center border-t-2 border-[#a5742b] pt-4 sm:pt-6 mt-4 sm:mt-6">
              <p className="font-serif text-base sm:text-lg text-[#2b1c12] mb-2 uppercase tracking-wide">Motto</p>
              <p className="font-serif text-2xl sm:text-3xl text-[#a5742b] font-bold italic">{motto}</p>
            </div>

            {/* Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pb-6">
              <button
                onClick={() => router.push(`/daily?month=${data.month}&day=${data.day}`)}
                className="bg-blue-600 active:bg-blue-700 text-white font-semibold py-4 sm:py-5 px-4 sm:px-6 rounded-lg shadow-lg transition-all duration-200 flex flex-col items-center justify-center min-h-[120px]"
              >
                <svg className="w-8 h-8 sm:w-10 sm:h-10 mb-2 sm:mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                <span className="text-base sm:text-lg">Daily Affirmation</span>
                <span className="text-xs sm:text-sm opacity-80 mt-1">Birthstone & Quote</span>
              </button>

              <button
                onClick={() => router.push(`/birthdays?month=${data.month}&day=${data.day}`)}
                className="bg-purple-600 active:bg-purple-700 text-white font-semibold py-4 sm:py-5 px-4 sm:px-6 rounded-lg shadow-lg transition-all duration-200 flex flex-col items-center justify-center min-h-[120px]"
              >
                <svg className="w-8 h-8 sm:w-10 sm:h-10 mb-2 sm:mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                <span className="text-base sm:text-lg">Famous Birthdays</span>
                <span className="text-xs sm:text-sm opacity-80 mt-1">Last 50 Years</span>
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
