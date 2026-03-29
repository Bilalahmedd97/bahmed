interface PartnerCardProps {
  name: string;
  logoUrl: string;
  description: string;
}

export default function PartnerCard({
  name,
  logoUrl,
  description,
}: PartnerCardProps) {
  return (
    <div className="flex flex-col rounded-lg bg-white shadow-md hover:shadow-md transition-shadow">
      {/* Logo Placeholder Area */}
      <div className="bg-gray-100 rounded-t-lg h-20 flex items-center justify-center">
        <h3 className="text-center text-lg font-semibold text-gray-800 px-4">
          {name}
        </h3>
      </div>

      {/* Description */}
      <div className="p-6 flex-1">
        <p className="text-gray-600 text-sm line-clamp-2">
          {description}
        </p>
      </div>
    </div>
  );
}
