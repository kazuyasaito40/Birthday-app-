import Image from 'next/image';
import DateInput from './components/DateInput';

export default function Home() {
  return (
    <main className="min-h-screen bg-navy-900 flex flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-4xl">
        <div className="mb-8 flex justify-center">
          <Image
            src="/Bday-app.svg"
            alt="Birthday App Homepage"
            width={800}
            height={600}
            priority
            className="w-full h-auto max-w-4xl"
          />
        </div>
        
        <div className="w-full max-w-md mx-auto">
          <DateInput />
        </div>
      </div>
    </main>
  );
}
