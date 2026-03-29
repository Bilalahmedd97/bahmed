interface EventCardProps {
  title: string;
  date: string;
  description: string;
  registrationLink?: string;
  imageUrl?: string;
  isPast: boolean;
  recap?: string;
}

export default function EventCard({
  title,
  date,
  description,
  registrationLink,
  isPast,
  recap,
}: EventCardProps) {
  return (
    <div
      className={`flex flex-col rounded-xl shadow hover:shadow-md transition-shadow duration-200 overflow-hidden ${
        isPast ? 'bg-gray-50' : 'bg-white'
      }`}
    >
      {/* Thumbnail placeholder */}
      <div
        className={`w-full ${isPast ? 'bg-gray-200' : 'bg-primary/10'}`}
        style={{ height: '160px' }}
      />

      {/* Card body */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        {/* Badge */}
        {isPast ? (
          <span className="self-start bg-gray-400 text-white text-sm font-medium px-3 py-1 rounded-full">
            Past Event
          </span>
        ) : (
          <span className="self-start bg-primary text-white text-sm font-medium px-3 py-1 rounded-full">
            {date}
          </span>
        )}

        {/* Title */}
        <h3 className="text-xl font-semibold text-gray-900">{title}</h3>

        {/* Description */}
        <p className="text-gray-600 text-sm line-clamp-3 flex-1">{description}</p>

        {/* Recap (past events only) */}
        {isPast && recap && (
          <p className="text-gray-500 text-sm italic">{recap}</p>
        )}

        {/* Register button / closed notice (upcoming only) */}
        {!isPast && (
          <div className="mt-auto pt-2">
            {registrationLink ? (
              <a
                href={registrationLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-primary text-white text-sm font-semibold px-4 py-2 rounded-md hover:bg-primary/90 transition-colors"
              >
                Register
              </a>
            ) : (
              <p className="text-gray-400 text-sm">Registration closed</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
