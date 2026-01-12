import DateInput from './components/DateInput';

export default function Home() {
  return (
    <main className="min-h-screen bg-navy-900 flex flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-2xl text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-yellow-400 mb-4 leading-tight">
          Birthday<br />Informational<br />App
        </h1>
        <p className="text-lg text-gray-200 italic mb-8">
          Discover historical events, famous birthdays, and your horoscope for your special day
        </p>
      </div>
      
      <div className="w-full max-w-md">
        <DateInput />
      </div>
    </main>
  );
}
