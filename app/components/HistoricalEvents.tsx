interface Event {
  year?: string;
  text: string;
}

interface HistoricalEventsProps {
  events: Event[];
}

export default function HistoricalEvents({ events }: HistoricalEventsProps) {
  if (!events || events.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Historical Events</h2>
        <p className="text-gray-600">No historical events found for this date.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Historical Events</h2>
      <div className="space-y-4">
        {events.map((event, index) => (
          <div key={index} className="border-l-4 border-blue-500 pl-4 py-2">
            {event.year && (
              <span className="text-sm font-semibold text-blue-600">{event.year}: </span>
            )}
            <p className="text-gray-700">{event.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
