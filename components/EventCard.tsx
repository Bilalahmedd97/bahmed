interface EventCardProps {
  title: string;
  date: string;
  description: string;
  registrationLink?: string;
  imageUrl?: string;
  isPast: boolean;
  recap?: string;
}

function formatDate(dateStr: string): string {
  const [year, month, day] = dateStr.split('-').map(Number);
  const months = [
    'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN',
    'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC',
  ];
  return `${day} ${months[month - 1]} ${year}`;
}

export default function EventCard({
  title,
  date,
  description,
  registrationLink,
  isPast,
  recap,
}: EventCardProps) {
  if (isPast) {
    return (
      <div className="flex flex-col rounded-xl shadow bg-gray-50 border border-gray-200 opacity-75 overflow-hidden">
        <div className="flex flex-col flex-1 p-5 gap-3">
          {/* Date badge */}
          <span className="self-start bg-primary text-white text-xs font-bold px-3 py-1 rounded">
            {formatDate(date)}
          </span>

          {/* Title */}
          <h3 className="text-gray-900 font-semibold text-lg">{title}</h3>

          {/* Description */}
          <p className="text-gray-600 text-sm line-clamp-3 flex-1">{description}</p>

          {/* Recap */}
          {recap && (
            <p className="text-gray-500 text-sm italic">{recap}</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col rounded-xl shadow bg-white border-l-4 border-primary overflow-hidden">
      <div className="flex flex-col flex-1 p-5 gap-3">
        {/* Date badge */}
        <span className="self-start bg-primary text-white text-xs font-bold px-3 py-1 rounded">
          {formatDate(date)}
        </span>

        {/* Title */}
        <h3 className="text-gray-900 font-semibold text-lg">{title}</h3>

        {/* Description */}
        <p className="text-gray-600 text-sm line-clamp-3 flex-1">{description}</p>

        {/* Register Now button */}
        {registrationLink && (
          <div className="mt-auto pt-2">
            <a
              href={registrationLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              Register Now
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
