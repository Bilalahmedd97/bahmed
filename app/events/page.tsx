import EventCard from '@/components/EventCard';
import { events } from '@/lib/data';

export default function EventsPage() {
  const upcomingEvents = events.filter((e) => !e.isPast);
  const pastEvents = events.filter((e) => e.isPast);

  return (
    <>
      {/* Hero */}
      <section className="flex items-center justify-center bg-primary min-h-[50vh]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center text-white">
          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight mb-3">
            Events
          </h1>
          <p className="text-xl sm:text-2xl font-medium text-white/90">
            Stay connected with what&apos;s happening at BAP Swinburne
          </p>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-8">Upcoming Events</h2>
          {upcomingEvents.length === 0 ? (
            <p className="text-gray-500 text-lg">No upcoming events at this time. Check back soon!</p>
          ) : (
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {upcomingEvents.map((event) => (
                <EventCard
                  key={event.id}
                  title={event.title}
                  date={event.date}
                  description={event.description}
                  registrationLink={event.registrationLink}
                  imageUrl={event.imageUrl}
                  isPast={event.isPast}
                  recap={event.recap}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Past Events */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-8">Past Events</h2>
          {pastEvents.length === 0 ? (
            <p className="text-gray-500 text-lg">No past events to show.</p>
          ) : (
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {pastEvents.map((event) => (
                <EventCard
                  key={event.id}
                  title={event.title}
                  date={event.date}
                  description={event.description}
                  registrationLink={event.registrationLink}
                  imageUrl={event.imageUrl}
                  isPast={event.isPast}
                  recap={event.recap}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
