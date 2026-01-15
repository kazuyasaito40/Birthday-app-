'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import LoadingSpinner from '../components/LoadingSpinner';
import { getBirthstone } from '../lib/birthstones';
import { getDailyAffirmation } from '../lib/affirmations';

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

function DailyContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [month, setMonth] = useState<number | null>(null);
  const [day, setDay] = useState<number | null>(null);

  useEffect(() => {
    const monthParam = searchParams.get('month');
    const dayParam = searchParams.get('day');

    if (!monthParam || !dayParam) {
      router.push('/');
      return;
    }

    setMonth(parseInt(monthParam, 10));
    setDay(parseInt(dayParam, 10));
  }, [searchParams, router]);

  if (!month || !day) {
    return (
      <main className="min-h-screen bg-[#f9f5ec] flex flex-col items-center justify-center px-4 py-8">
        <LoadingSpinner />
      </main>
    );
  }

  const monthName = monthNames[month - 1];
  const dateLabel = `${monthName} ${day}${getOrdinalSuffix(day)}`;
  const birthstone = getBirthstone(month);
  const affirmation = getDailyAffirmation(month, day);

  return (
    <main className="min-h-screen bg-[#f9f5ec] py-10 px-4 text-[#2b1c12]">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <button
            onClick={() => router.push(`/results?month=${month}&day=${day}`)}
            className="text-[#a5742b] hover:text-[#8e5f1c] font-semibold mb-4 inline-flex items-center"
          >
            ← Back to Results
          </button>
        </div>

        <div className="space-y-8">
          {/* Date Header */}
          <div className="text-center">
            <h1 className="font-serif text-4xl md:text-5xl text-[#2b1c12] mb-2">{dateLabel}</h1>
            <p className="text-lg text-[#a5742b]">Your Daily Inspiration</p>
          </div>

          {/* Daily Affirmation */}
          <div className="bg-white rounded-lg p-8 border-2 border-[#a5742b] shadow-md">
            <h2 className="font-serif text-2xl text-[#a5742b] mb-4 text-center">Daily Affirmation</h2>
            <div className="text-center py-6">
              <p className="text-xl md:text-2xl leading-relaxed text-[#2b1c12] font-serif italic">
                "{affirmation}"
              </p>
            </div>
          </div>

          {/* Birthstone */}
          <div className="bg-white rounded-lg p-8 border-2 border-[#a5742b] shadow-md">
            <h2 className="font-serif text-2xl text-[#a5742b] mb-6 text-center">Your Birthstone</h2>
            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
              <div 
                className="w-32 h-32 rounded-full shadow-lg flex items-center justify-center"
                style={{ backgroundColor: birthstone.color }}
              >
                <span className="text-white text-4xl font-bold">
                  {birthstone.name.charAt(0)}
                </span>
              </div>
              <div className="text-center md:text-left">
                <h3 className="text-3xl font-serif font-bold text-[#2b1c12] mb-2">
                  {birthstone.name}
                </h3>
                <p className="text-lg text-[#2b1c12] font-serif">
                  {birthstone.description}
                </p>
                <p className="text-sm text-gray-600 mt-2">
                  Color: <span style={{ color: birthstone.color }} className="font-semibold">{birthstone.name}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function DailyPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen bg-[#f9f5ec] flex flex-col items-center justify-center px-4 py-8">
        <LoadingSpinner />
      </main>
    }>
      <DailyContent />
    </Suspense>
  );
}
