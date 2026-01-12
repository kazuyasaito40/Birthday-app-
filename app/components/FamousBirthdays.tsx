interface Birthday {
  year?: string;
  text: string;
}

interface FamousBirthdaysProps {
  birthdays: Birthday[];
}

export default function FamousBirthdays({ birthdays }: FamousBirthdaysProps) {
  if (!birthdays || birthdays.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Famous Birthdays</h2>
        <p className="text-gray-600">No famous birthdays found for this date.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Famous Birthdays</h2>
      <div className="space-y-4">
        {birthdays.map((birthday, index) => (
          <div key={index} className="border-l-4 border-purple-500 pl-4 py-2">
            {birthday.year && (
              <span className="text-sm font-semibold text-purple-600">{birthday.year}: </span>
            )}
            <p className="text-gray-700">{birthday.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
