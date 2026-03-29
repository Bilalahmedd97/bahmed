import React from 'react';

interface TeamCardProps {
  name: string;
  role: string;
  headshotUrl: string;
  linkedinUrl: string;
}

export default function TeamCard({
  name,
  role,
  headshotUrl,
  linkedinUrl,
}: TeamCardProps) {
  // Extract first letters of first and last name for initials
  const initials = name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

  return (
    <div className="flex flex-col items-center rounded-lg bg-white p-6 shadow-md hover:-translate-y-1 hover:shadow-lg transition-all duration-200">
      {/* Circular Avatar with Initials */}
      <div className="flex items-center justify-center w-[120px] h-[120px] rounded-full bg-primary text-white text-xl font-semibold mb-4">
        {initials}
      </div>

      {/* Name */}
      <h3 className="text-gray-900 font-semibold text-lg mb-1">{name}</h3>

      {/* Role */}
      <p className="text-primary text-sm font-medium mb-4">{role}</p>

      {/* LinkedIn Icon Link */}
      <a
        href={linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${name} LinkedIn profile`}
        className="text-primary hover:text-primary/80 transition-colors"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      </a>
    </div>
  );
}
