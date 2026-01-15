// Daily affirmations - rotated based on day of year
export const affirmations = [
  "You are capable of achieving great things today.",
  "Your unique perspective brings value to the world.",
  "Every challenge is an opportunity for growth.",
  "You have the strength to overcome any obstacle.",
  "Your dreams are valid and within reach.",
  "You deserve happiness and fulfillment.",
  "Today is a fresh start full of possibilities.",
  "You are enough, just as you are.",
  "Your journey is uniquely yours and beautiful.",
  "You have the power to create positive change.",
  "Trust in your abilities and inner wisdom.",
  "You are surrounded by love and support.",
  "Every step forward is progress worth celebrating.",
  "You radiate positivity and attract good energy.",
  "Your potential is limitless.",
  "You are worthy of all the good things coming your way.",
  "Today, choose kindness and compassion.",
  "You have everything you need to succeed.",
  "Your presence makes a difference in the world.",
  "Believe in yourself and your journey.",
  "You are creating the life you envision.",
  "Your courage inspires others.",
  "You are a beacon of light and hope.",
  "Every day is a chance to grow and learn.",
  "You are exactly where you need to be.",
  "Your authenticity is your superpower.",
  "You have the resilience to bounce back stronger.",
  "Today, embrace your uniqueness.",
  "You are deserving of love and respect.",
  "Your future is bright and full of promise.",
  "You have the wisdom to make the right choices.",
  "You are a source of joy and inspiration.",
];

export function getDailyAffirmation(month: number, day: number): string {
  // Calculate day of year (1-365/366)
  const isLeapYear = (year: number) => (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
  const currentYear = new Date().getFullYear();
  const daysInMonth = [31, isLeapYear(currentYear) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  
  let dayOfYear = 0;
  for (let i = 0; i < month - 1; i++) {
    dayOfYear += daysInMonth[i];
  }
  dayOfYear += day;
  
  // Use day of year to select affirmation (cycles through the array)
  const index = (dayOfYear - 1) % affirmations.length;
  return affirmations[index];
}
