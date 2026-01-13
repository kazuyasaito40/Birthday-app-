interface HoroscopeData {
  sign: string;
  description: string;
  luckyNumber?: string;
  luckyColor?: string;
  mood?: string;
  compatibility?: string;
}

interface HoroscopeProps {
  horoscope: HoroscopeData | null;
}

const zodiacSigns: { [key: string]: string } = {
  'capricorn': 'Capricorn',
  'aquarius': 'Aquarius',
  'pisces': 'Pisces',
  'aries': 'Aries',
  'taurus': 'Taurus',
  'gemini': 'Gemini',
  'cancer': 'Cancer',
  'leo': 'Leo',
  'virgo': 'Virgo',
  'libra': 'Libra',
  'scorpio': 'Scorpio',
  'sagittarius': 'Sagittarius',
};

const zodiacSymbols: { [key: string]: string } = {
  'capricorn': '♑',
  'aquarius': '♒',
  'pisces': '♓',
  'aries': '♈',
  'taurus': '♉',
  'gemini': '♊',
  'cancer': '♋',
  'leo': '♌',
  'virgo': '♍',
  'libra': '♎',
  'scorpio': '♏',
  'sagittarius': '♐',
};

export default function Horoscope({ horoscope }: HoroscopeProps) {
  if (!horoscope) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Horoscope</h2>
        <p className="text-gray-600">Horoscope information unavailable.</p>
      </div>
    );
  }

  const signName = zodiacSigns[horoscope.sign.toLowerCase()] || horoscope.sign;
  const signSymbol = zodiacSymbols[horoscope.sign.toLowerCase()] || '';

  return (
    <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg shadow-md p-6 text-white">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">Horoscope</h2>
        <span className="text-6xl" title={signName}>{signSymbol}</span>
      </div>
      <div className="mb-4">
        <span className="text-xl font-semibold bg-white/20 px-3 py-1 rounded-full">
          {signName}
        </span>
      </div>
      <p className="mb-4 text-white/90 leading-relaxed">{horoscope.description}</p>
      <div className="grid grid-cols-2 gap-4 mt-4">
        {horoscope.luckyNumber && (
          <div className="bg-white/20 rounded-lg p-3">
            <p className="text-sm font-semibold mb-1">Lucky Number</p>
            <p className="text-lg">{horoscope.luckyNumber}</p>
          </div>
        )}
        {horoscope.luckyColor && (
          <div className="bg-white/20 rounded-lg p-3">
            <p className="text-sm font-semibold mb-1">Lucky Color</p>
            <p className="text-lg">{horoscope.luckyColor}</p>
          </div>
        )}
        {horoscope.mood && (
          <div className="bg-white/20 rounded-lg p-3">
            <p className="text-sm font-semibold mb-1">Mood</p>
            <p className="text-lg">{horoscope.mood}</p>
          </div>
        )}
        {horoscope.compatibility && (
          <div className="bg-white/20 rounded-lg p-3">
            <p className="text-sm font-semibold mb-1">Compatibility</p>
            <p className="text-lg">{horoscope.compatibility}</p>
          </div>
        )}
      </div>
    </div>
  );
}
