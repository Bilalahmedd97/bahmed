import TeamCard from '@/components/TeamCard';
import { teamMembers } from '@/lib/data';

export default function TeamPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="flex items-center justify-center bg-primary min-h-[50vh]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center text-white">
          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight mb-3">
            Our Team
          </h1>
          <p className="text-xl sm:text-2xl font-medium text-white/90">
            Meet the committee behind Beta Alpha Psi Swinburne
          </p>
        </div>
      </section>

      {/* Team Grid Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {teamMembers.map((member) => (
              <TeamCard
                key={member.id}
                name={member.name}
                role={member.role}
                headshotUrl={member.headshotUrl}
                linkedinUrl={member.linkedinUrl}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
