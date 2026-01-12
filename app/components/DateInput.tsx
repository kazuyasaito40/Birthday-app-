'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function DateInput() {
  const [month, setMonth] = useState<string>('');
  const [day, setDay] = useState<string>('');
  const [error, setError] = useState<string>('');
  const router = useRouter();

  const months = [
    { value: '1', label: 'January' },
    { value: '2', label: 'February' },
    { value: '3', label: 'March' },
    { value: '4', label: 'April' },
    { value: '5', label: 'May' },
    { value: '6', label: 'June' },
    { value: '7', label: 'July' },
    { value: '8', label: 'August' },
    { value: '9', label: 'September' },
    { value: '10', label: 'October' },
    { value: '11', label: 'November' },
    { value: '12', label: 'December' },
  ];

  const getDaysInMonth = (monthNum: number): number => {
    const daysInMonth = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    return daysInMonth[monthNum - 1] || 31;
  };

  const validateDate = (monthNum: number, dayNum: number): boolean => {
    if (monthNum < 1 || monthNum > 12) return false;
    const daysInMonth = getDaysInMonth(monthNum);
    return dayNum >= 1 && dayNum <= daysInMonth;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const monthNum = parseInt(month);
    const dayNum = parseInt(day);

    if (!month || !day) {
      setError('Please select both month and day');
      return;
    }

    if (!validateDate(monthNum, dayNum)) {
      setError('Please enter a valid date');
      return;
    }

    router.push(`/results?month=${monthNum}&day=${dayNum}`);
  };

  const days = month
    ? Array.from({ length: getDaysInMonth(parseInt(month)) }, (_, i) => i + 1)
    : [];

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto space-y-6">
      <div className="space-y-4">
        <div>
          <label htmlFor="month" className="block text-sm font-medium mb-2 text-gray-200">
            Month
          </label>
          <select
            id="month"
            value={month}
            onChange={(e) => {
              setMonth(e.target.value);
              setDay('');
              setError('');
            }}
            className="w-full px-4 py-3 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent bg-amber-50 text-gray-900"
          >
            <option value="">Select Month</option>
            {months.map((m) => (
              <option key={m.value} value={m.value}>
                {m.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="day" className="block text-sm font-medium mb-2 text-gray-200">
            Day
          </label>
          <select
            id="day"
            value={day}
            onChange={(e) => {
              setDay(e.target.value);
              setError('');
            }}
            disabled={!month}
            className="w-full px-4 py-3 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent bg-amber-50 text-gray-900 disabled:bg-gray-100 disabled:cursor-not-allowed"
          >
            <option value="">Select Day</option>
            {days.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && (
        <div className="text-red-600 text-sm text-center">{error}</div>
      )}

      <button
        type="submit"
        disabled={!month || !day}
        className="w-full py-3 px-6 bg-yellow-400 text-gray-900 font-semibold rounded-lg hover:bg-yellow-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2 disabled:bg-gray-400 disabled:text-gray-600 disabled:cursor-not-allowed transition-colors"
      >
        Discover Your Birthday
      </button>
    </form>
  );
}
