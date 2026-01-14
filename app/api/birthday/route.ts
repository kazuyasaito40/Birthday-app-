import { NextRequest, NextResponse } from 'next/server';

interface HistoricalEvent {
  year?: string;
  text: string;
  image?: string;
}

interface HoroscopeResponse {
  sign: string;
  description: string;
  lucky_number?: string;
  lucky_color?: string;
  mood?: string;
  compatibility?: string;
}

function getZodiacSign(month: number, day: number): string {
  // Zodiac sign date ranges
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) {
    return 'capricorn';
  } else if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) {
    return 'aquarius';
  } else if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) {
    return 'pisces';
  } else if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) {
    return 'aries';
  } else if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) {
    return 'taurus';
  } else if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) {
    return 'gemini';
  } else if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) {
    return 'cancer';
  } else if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) {
    return 'leo';
  } else if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) {
    return 'virgo';
  } else if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) {
    return 'libra';
  } else if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) {
    return 'scorpio';
  } else if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) {
    return 'sagittarius';
  }
  
  return 'capricorn'; // default fallback
}

async function fetchHistoricalEvents(month: number, day: number): Promise<{
  events: HistoricalEvent[];
  births: HistoricalEvent[];
}> {
  // Format month and day with leading zeros for APIs that need it
  const monthStr = month.toString().padStart(2, '0');
  const dayStr = day.toString().padStart(2, '0');

  // Try multiple API sources in order
  const apiConfigs = [
    {
      name: 'Wikipedia',
      url: `https://api.wikimedia.org/feed/v1/wikipedia/en/onthisday/all/${month}/${day}`,
      handler: (data: any) => {
        const events: HistoricalEvent[] = [];
        const births: HistoricalEvent[] = [];

        // Wikipedia API structure - events
        if (data.events && Array.isArray(data.events)) {
          data.events.slice(0, 20).forEach((event: any) => {
            let text = '';
            let image = '';
            
            if (event.text) {
              text = event.text;
            } else if (event.pages && event.pages.length > 0) {
              text = event.pages[0].extract || event.pages[0].title || '';
            }
            
            // Extract image URL if available
            if (event.pages && event.pages.length > 0) {
              const page = event.pages[0];
              if (page.thumbnail && page.thumbnail.source) {
                image = page.thumbnail.source;
              } else if (page.originalimage && page.originalimage.source) {
                image = page.originalimage.source;
              }
            }
            
            // Fallback: Generate a placeholder image using year
            if (!image && event.year) {
              image = `https://placehold.co/100x100/2563eb/white?text=${event.year}`;
            }
            
            if (text && text.trim().length > 0) {
              events.push({
                year: event.year?.toString(),
                text: text.trim(),
                image: image || undefined,
              });
            }
          });
        }

        // Wikipedia API structure - births
        if (data.births && Array.isArray(data.births)) {
          data.births.slice(0, 20).forEach((birth: any) => {
            let text = '';
            let image = '';
            
            if (birth.text) {
              text = birth.text;
            } else if (birth.pages && birth.pages.length > 0) {
              text = birth.pages[0].extract || birth.pages[0].title || '';
            }
            
            // Extract image URL if available
            if (birth.pages && birth.pages.length > 0) {
              const page = birth.pages[0];
              if (page.thumbnail && page.thumbnail.source) {
                image = page.thumbnail.source;
              } else if (page.originalimage && page.originalimage.source) {
                image = page.originalimage.source;
              }
            }
            
            // Fallback: Generate a placeholder image using initials from name
            if (!image && birth.text) {
              // Extract name (usually before comma or dash)
              const nameMatch = birth.text.match(/^([^,\-\(]+)/);
              const name = nameMatch ? nameMatch[1].trim() : birth.year || '?';
              const initials = name.split(' ').map((w: string) => w[0]).join('').substring(0, 2).toUpperCase();
              image = `https://placehold.co/100x100/9333ea/white?text=${encodeURIComponent(initials)}`;
            }
            
            if (text && text.trim().length > 0) {
              births.push({
                year: birth.year?.toString(),
                text: text.trim(),
                image: image || undefined,
              });
            }
          });
        }

        return { events, births };
      }
    },
    {
      name: 'ZenQuotes',
      url: `https://today.zenquotes.io/api/${month}/${day}`,
      handler: (data: any) => {
        const events: HistoricalEvent[] = [];
        const births: HistoricalEvent[] = [];

        console.log('[Historical Events] ZenQuotes data structure:', Object.keys(data));

        // Try different possible field names (case-insensitive)
        const eventsData = data.Events || data.events || data.EVENT || data['Events'] || [];
        const birthsData = data.Births || data.births || data.BIRTH || data['Births'] || [];

        if (Array.isArray(eventsData) && eventsData.length > 0) {
          console.log(`[Historical Events] Found ${eventsData.length} events in ZenQuotes response`);
          events.push(...eventsData.map((event: any) => {
            const year = event.Year || event.year || event.YEAR || '';
            const text = event.Text || event.Event || event.text || event.event || event.TEXT || event.description || '';
            return {
              year: year?.toString(),
              text: text,
            };
          }).filter((e: HistoricalEvent) => e.text && e.text.trim().length > 0));
        }

        if (Array.isArray(birthsData) && birthsData.length > 0) {
          console.log(`[Historical Events] Found ${birthsData.length} births in ZenQuotes response`);
          births.push(...birthsData.map((birth: any) => {
            const year = birth.Year || birth.year || birth.YEAR || '';
            const text = birth.Text || birth.Person || birth.text || birth.person || birth.TEXT || birth.PERSON || birth.description || birth.name || '';
            return {
              year: year?.toString(),
              text: text,
            };
          }).filter((b: HistoricalEvent) => b.text && b.text.trim().length > 0));
        }

        return { events, births };
      }
    },
    {
      name: 'HistoryAPI',
      url: `https://history.muffinlabs.com/date/${month}/${day}`,
      handler: (data: any) => {
        const events: HistoricalEvent[] = [];
        const births: HistoricalEvent[] = [];

        if (data.data && data.data.Events && Array.isArray(data.data.Events)) {
          events.push(...data.data.Events.map((event: any) => {
            const year = event.year?.toString() || '';
            const text = event.text || '';
            // Generate placeholder image for events
            const image = year ? `https://placehold.co/100x100/2563eb/white?text=${year}` : undefined;
            return {
              year,
              text,
              image,
            };
          }).filter((e: HistoricalEvent) => e.text && e.text.trim().length > 0));
        }

        if (data.data && data.data.Births && Array.isArray(data.data.Births)) {
          births.push(...data.data.Births.map((birth: any) => {
            const year = birth.year?.toString() || '';
            const text = birth.text || '';
            // Generate placeholder image with initials for births
            const nameMatch = text.match(/^([^,\-\(]+)/);
            const name = nameMatch ? nameMatch[1].trim() : year;
            const initials = name.split(' ').map((w: string) => w[0]).join('').substring(0, 2).toUpperCase();
            const image = initials ? `https://placehold.co/100x100/9333ea/white?text=${encodeURIComponent(initials)}` : undefined;
            return {
              year,
              text,
              image,
            };
          }).filter((b: HistoricalEvent) => b.text && b.text.trim().length > 0));
        }

        return { events, births };
      }
    }
  ];

  for (const apiConfig of apiConfigs) {
    try {
      console.log(`[Historical Events] Trying ${apiConfig.name} API: ${apiConfig.url}`);
      
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000);

      const response = await fetch(apiConfig.url, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'User-Agent': 'BirthdayApp/1.0 (contact@example.com)',
        },
        signal: controller.signal,
        cache: 'no-store',
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorText = await response.text().catch(() => 'Unable to read error');
        console.error(`[Historical Events] ❌ ${apiConfig.name} API returned status ${response.status}`);
        console.error(`  Response: ${errorText.substring(0, 200)}`);
        continue;
      }

      const data = await response.json();
      console.log(`[Historical Events] ${apiConfig.name} API response received`);
      console.log(`[Historical Events] Response keys:`, Object.keys(data));
      console.log(`[Historical Events] Sample data:`, JSON.stringify(data).substring(0, 500));
      
      const result = apiConfig.handler(data);
      
      console.log(`[Historical Events] ${apiConfig.name} parsed: ${result.events.length} events, ${result.births.length} births`);

      if (result.events.length > 0 || result.births.length > 0) {
        console.log(`[Historical Events] ✅ Successfully fetched from ${apiConfig.name}`);
        return result;
      } else {
        console.log(`[Historical Events] ⚠️ ${apiConfig.name} returned empty data, trying next API`);
        console.log(`[Historical Events] Data structure:`, {
          hasEvents: !!data.events,
          hasBirths: !!data.births,
          eventsType: Array.isArray(data.events) ? 'array' : typeof data.events,
          birthsType: Array.isArray(data.births) ? 'array' : typeof data.births,
        });
      }
    } catch (error: any) {
      console.error(`[Historical Events] ❌ Error with ${apiConfig.name} API:`);
      console.error(`  Error type: ${error.name}`);
      console.error(`  Error message: ${error.message}`);
      if (error.name === 'AbortError') {
        console.error(`  ⏱️ ${apiConfig.name} API timed out after 10 seconds`);
      } else if (error.message.includes('fetch')) {
        console.error(`  🌐 Network error - API might be unreachable`);
      }
      continue;
    }
  }

  // If all APIs fail, return empty arrays (don't show fake data)
  console.error('[Historical Events] ❌ All APIs failed!');
  console.error('[Historical Events] Check the logs above to see what went wrong with each API');
  return { events: [], births: [] };
}

async function fetchHoroscope(sign: string): Promise<HoroscopeResponse | null> {
  const apis = [
    // Primary: Aztro API
    `https://aztro.sameerkumar.website/?sign=${sign}&day=today`,
    // Alternative: Same API with different endpoint
    `https://aztro.sameerkumar.website/?sign=${sign}&day=tomorrow`,
  ];

  for (const apiUrl of apis) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000);

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        console.log(`Horoscope API ${apiUrl} returned status ${response.status}`);
        continue;
      }

      const data = await response.json();
      console.log(`Successfully fetched horoscope from ${apiUrl}`);

      if (data.description) {
        return {
          sign: sign,
          description: data.description || '',
          lucky_number: data.lucky_number?.toString() || data.luckyNumber?.toString(),
          lucky_color: data.lucky_color || data.luckyColor,
          mood: data.mood,
          compatibility: data.compatibility,
        };
      }
    } catch (error: any) {
      console.error(`Error with horoscope API ${apiUrl}:`, error.message);
      continue;
    }
  }

  // Fallback: Return a basic horoscope message if API fails
  console.warn('All horoscope APIs failed, returning fallback');
  return {
    sign: sign,
    description: `Your ${sign} horoscope for today. The stars align in your favor, bringing opportunities for growth and positive change. Trust your instincts and embrace new possibilities.`,
    lucky_number: '7',
    lucky_color: 'Blue',
    mood: 'Optimistic',
    compatibility: 'Libra',
  };
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const month = parseInt(searchParams.get('month') || '');
    const day = parseInt(searchParams.get('day') || '');

    if (!month || !day || month < 1 || month > 12 || day < 1 || day > 31) {
      return NextResponse.json(
        { error: 'Invalid date parameters' },
        { status: 400 }
      );
    }

    console.log(`[API] Fetching data for month: ${month}, day: ${day}`);

    // Fetch data in parallel
    const [historicalData, zodiacSign] = await Promise.all([
      fetchHistoricalEvents(month, day),
      Promise.resolve(getZodiacSign(month, day)),
    ]);

    console.log(`[API] Zodiac sign: ${zodiacSign}`);
    console.log(`[API] Found ${historicalData.events.length} events and ${historicalData.births.length} births`);

    const horoscope = await fetchHoroscope(zodiacSign);
    console.log(`[API] Horoscope fetched: ${horoscope ? 'yes' : 'no'}`);

    const summary =
      horoscope?.description ||
      historicalData.events[0]?.text ||
      `Insights for ${month}/${day}.`;

    const result = {
      month,
      day,
      zodiacSign,
      events: historicalData.events,
      births: historicalData.births,
      horoscope,
      summary,
    };

    return NextResponse.json(result);
  } catch (error: any) {
    console.error('[API] Error in GET handler:', error.message, error.stack);
    return NextResponse.json(
      { 
        error: 'Failed to fetch birthday information',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined
      },
      { status: 500 }
    );
  }
}
