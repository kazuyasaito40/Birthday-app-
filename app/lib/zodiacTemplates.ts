export interface ZodiacTemplate {
  title: string;
  dateRange: string;
  rulingPlanet: string;
  personalPlanets: string;
  virtues: string;
  vices: string;
  careers: string;
  skills: string;
  compatibleWith: string;
  motto: string;
  secondParagraph: string;
}

export const zodiacTemplates: Record<string, ZodiacTemplate> = {
  capricorn: {
    title: 'The Focused Pioneer',
    dateRange: 'December 22 - January 19',
    rulingPlanet: 'Saturn',
    personalPlanets: 'Mars and Sun',
    virtues: 'Authoritative, organized, courageous',
    vices: 'Stubborn, intolerant, workaholic',
    careers: 'CEO, architect, military leader',
    skills: 'Exceptional focus, strategic planning, leadership under pressure',
    compatibleWith: 'Virgo, Taurus',
    motto: 'Disciplined achievers',
    secondParagraph:
      'You set a steady pace and build foundations that last. Your practical mindset helps others feel secure, especially in uncertain times.',
  },
  aquarius: {
    title: 'The Visionary Thinker',
    dateRange: 'January 20 - February 18',
    rulingPlanet: 'Uranus',
    personalPlanets: 'Mercury and Moon',
    virtues: 'Innovative, independent, humanitarian',
    vices: 'Detached, stubborn, unpredictable',
    careers: 'Scientist, inventor, social advocate',
    skills: 'Future-focused thinking, systems design, community building',
    compatibleWith: 'Gemini, Libra',
    motto: 'Ideas that liberate',
    secondParagraph:
      'You thrive when exploring new perspectives and creating space for progress. People rely on you to challenge old patterns with fresh insight.',
  },
  pisces: {
    title: 'The Dreamy Healer',
    dateRange: 'February 19 - March 20',
    rulingPlanet: 'Neptune',
    personalPlanets: 'Jupiter and Venus',
    virtues: 'Compassionate, intuitive, artistic',
    vices: 'Escapist, indecisive, overly trusting',
    careers: 'Artist, therapist, healer',
    skills: 'Empathy, creative expression, emotional intelligence',
    compatibleWith: 'Cancer, Scorpio',
    motto: 'Feel deeply, heal gently',
    secondParagraph:
      'Your sensitivity is a gift that helps others feel seen. When grounded, you transform emotion into inspiration and kindness.',
  },
  aries: {
    title: 'The Bold Trailblazer',
    dateRange: 'March 21 - April 19',
    rulingPlanet: 'Mars',
    personalPlanets: 'Sun and Jupiter',
    virtues: 'Fearless, energetic, decisive',
    vices: 'Impatient, impulsive, competitive',
    careers: 'Entrepreneur, athlete, leader',
    skills: 'Initiative, momentum, courageous action',
    compatibleWith: 'Leo, Sagittarius',
    motto: 'First to move',
    secondParagraph:
      'You lead with instinct and spark new beginnings. Your courage empowers others to act with confidence.',
  },
  taurus: {
    title: 'The Steady Builder',
    dateRange: 'April 20 - May 20',
    rulingPlanet: 'Venus',
    personalPlanets: 'Moon and Mercury',
    virtues: 'Loyal, grounded, dependable',
    vices: 'Stubborn, possessive, resistant to change',
    careers: 'Designer, chef, financial advisor',
    skills: 'Consistency, craftsmanship, patience',
    compatibleWith: 'Virgo, Capricorn',
    motto: 'Build with care',
    secondParagraph:
      'You value stability and create comfort for yourself and others. Your persistence turns goals into lasting results.',
  },
  gemini: {
    title: 'The Curious Communicator',
    dateRange: 'May 21 - June 20',
    rulingPlanet: 'Mercury',
    personalPlanets: 'Venus and Mars',
    virtues: 'Adaptable, witty, social',
    vices: 'Restless, inconsistent, scattered',
    careers: 'Writer, journalist, educator',
    skills: 'Communication, learning, versatility',
    compatibleWith: 'Libra, Aquarius',
    motto: 'Stay curious',
    secondParagraph:
      'You bring people together through stories and ideas. Your agile mind helps others see multiple possibilities.',
  },
  cancer: {
    title: 'The Nurturing Guardian',
    dateRange: 'June 21 - July 22',
    rulingPlanet: 'Moon',
    personalPlanets: 'Venus and Mars',
    virtues: 'Protective, loyal, intuitive',
    vices: 'Moody, guarded, overly cautious',
    careers: 'Counselor, caregiver, community leader',
    skills: 'Emotional care, memory, intuition',
    compatibleWith: 'Scorpio, Pisces',
    motto: 'Lead with heart',
    secondParagraph:
      'You sense what people need before they speak. Your presence creates safety and a sense of belonging.',
  },
  leo: {
    title: 'The Radiant Leader',
    dateRange: 'July 23 - August 22',
    rulingPlanet: 'Sun',
    personalPlanets: 'Mars and Jupiter',
    virtues: 'Confident, generous, charismatic',
    vices: 'Proud, dramatic, stubborn',
    careers: 'Performer, manager, public speaker',
    skills: 'Leadership, creativity, inspiration',
    compatibleWith: 'Aries, Sagittarius',
    motto: 'Shine with purpose',
    secondParagraph:
      'You bring warmth and courage to any room. Your enthusiasm motivates others to believe in themselves.',
  },
  virgo: {
    title: 'The Precise Analyst',
    dateRange: 'August 23 - September 22',
    rulingPlanet: 'Mercury',
    personalPlanets: 'Venus and Moon',
    virtues: 'Detail-oriented, reliable, practical',
    vices: 'Overcritical, anxious, perfectionist',
    careers: 'Analyst, editor, health professional',
    skills: 'Organization, accuracy, service',
    compatibleWith: 'Taurus, Capricorn',
    motto: 'Refine the craft',
    secondParagraph:
      'You improve everything you touch. Your careful eye makes plans smoother and outcomes stronger.',
  },
  libra: {
    title: 'The Harmonious Diplomat',
    dateRange: 'September 23 - October 22',
    rulingPlanet: 'Venus',
    personalPlanets: 'Mercury and Mars',
    virtues: 'Balanced, charming, fair-minded',
    vices: 'Indecisive, people-pleasing, avoidant',
    careers: 'Mediator, designer, lawyer',
    skills: 'Negotiation, aesthetics, cooperation',
    compatibleWith: 'Gemini, Aquarius',
    motto: 'Seek balance',
    secondParagraph:
      'You bring people together with grace. Your sense of fairness helps groups find common ground.',
  },
  scorpio: {
    title: 'The Intense Strategist',
    dateRange: 'October 23 - November 21',
    rulingPlanet: 'Pluto',
    personalPlanets: 'Mars and Venus',
    virtues: 'Focused, resilient, intuitive',
    vices: 'Secretive, jealous, controlling',
    careers: 'Detective, psychologist, researcher',
    skills: 'Depth, strategy, transformation',
    compatibleWith: 'Cancer, Pisces',
    motto: 'Go beneath the surface',
    secondParagraph:
      'You thrive in moments of transformation. Your depth brings clarity to complex situations.',
  },
  sagittarius: {
    title: 'The Fearless Explorer',
    dateRange: 'November 22 - December 21',
    rulingPlanet: 'Jupiter',
    personalPlanets: 'Sun and Mars',
    virtues: 'Optimistic, adventurous, honest',
    vices: 'Blunt, restless, irresponsible',
    careers: 'Traveler, teacher, entrepreneur',
    skills: 'Big-picture thinking, courage, growth mindset',
    compatibleWith: 'Aries, Leo',
    motto: 'Chase the horizon',
    secondParagraph:
      'You inspire others to embrace possibility. Your energy brings momentum and hope to every journey.',
  },
};

export function getZodiacTemplate(sign: string): ZodiacTemplate {
  const normalized = sign.toLowerCase();
  return zodiacTemplates[normalized] || zodiacTemplates.capricorn;
}
