'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function HomepageWithInput() {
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
    <div className="relative w-full h-screen overflow-hidden">
      {/* SVG Background - Full Screen */}
      <div className="absolute inset-0 w-full h-full flex items-center justify-center">
        <Image
          src="/Bday-app.svg"
          alt="Birthday App Homepage"
          width={2768}
          height={2532}
          priority
          className="w-full h-full object-cover"
          style={{ objectFit: 'cover' }}
        />
      </div>
      
      {/* Overlay Interactive Elements */}
      <form onSubmit={handleSubmit} className="absolute inset-0 flex items-center justify-center z-10">
        <div className="relative w-[60%] max-w-md space-y-4" style={{ marginTop: '40%' }}>
            {/* Month Button/Dropdown */}
            <div className="relative">
              <select
                id="month"
                value={month}
                onChange={(e) => {
                  setMonth(e.target.value);
                  setDay('');
                  setError('');
                }}
                className="w-full px-6 py-4 text-xl font-semibold bg-[#bb8e53] text-[#0a0909] rounded-lg border-2 border-[#aa753e] cursor-pointer appearance-none text-center hover:bg-[#aa753e] transition-colors focus:outline-none focus:ring-2 focus:ring-[#f3ce9e]"
                style={{
                  fontFamily: "'Apple Chancery', cursive",
                }}
              >
                <option value="">Month</option>
                {months.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Day Button/Dropdown */}
            <div className="relative">
              <select
                id="day"
                value={day}
                onChange={(e) => {
                  setDay(e.target.value);
                  setError('');
                }}
                disabled={!month}
                className="w-full px-6 py-4 text-xl font-semibold bg-[#bb8e53] text-[#0a0909] rounded-lg border-2 border-[#aa753e] cursor-pointer appearance-none text-center hover:bg-[#aa753e] transition-colors focus:outline-none focus:ring-2 focus:ring-[#f3ce9e] disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  fontFamily: "'Apple Chancery', cursive",
                }}
              >
                <option value="">Day</option>
                {days.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            {/* Discover Button */}
            <button
              type="submit"
              disabled={!month || !day}
              className="w-full px-6 py-4 text-xl font-semibold bg-[#bb8e53] text-[#0a0909] rounded-lg border-2 border-[#aa753e] hover:bg-[#aa753e] transition-colors focus:outline-none focus:ring-2 focus:ring-[#f3ce9e] disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                fontFamily: "'Apple Chancery', cursive",
              }}
            >
              Discover
            </button>

            {error && (
              <div className="text-red-400 text-sm text-center mt-2">{error}</div>
            )}
          </div>
        </form>
    </div>
  );
}
