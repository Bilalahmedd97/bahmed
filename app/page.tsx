import Link from 'next/link';
import HeroSection from '@/components/HeroSection';
import { events, stats } from '@/lib/data';

export default function Home() {
  const upcomingEvents = events.filter((e) => !e.isPast).slice(0, 3);

  return (
    <>
      {/* 1. Hero */}
      <HeroSection />

      {/* 2. Intro blurb */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-5">
            What is Beta Alpha Psi?
          </h2>
          <p className="text-lg leading-relaxed text-gray-600">
            Beta Alpha Psi is an international honorary accounting, finance, and information
            systems fraternity. Our Swinburne University chapter connects high-achieving
            students with professional opportunities, networking events, and industry
            mentorship. We bridge the gap between academic excellence and real-world
            career success, partnering with leading firms across Australia to give our
            members a competitive edge.
          </p>
        </div>
      </section>

      {/* 3. Upcoming events preview */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-8">
            <h2 className="text-3xl font-bold text-foreground">Upcoming Events</h2>
            <Link
              href="/events"
              className="text-sm font-medium text-primary hover:underline"
            >
              View all events &rarr;
            </Link>
          </div>

          {upcomingEvents.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
              <p className="text-lg text-gray-600">
                No upcoming events at this time. Check back soon!
              </p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {upcomingEvents.map((event) => (
                <div
                  key={event.id}
                  className="bg-white rounded-lg border border-gray-200 shadow-sm flex flex-col overflow-hidden"
                >
                  {/* Crimson top accent bar */}
                  <div className="h-1.5 bg-primary" />

                  <div className="flex flex-col flex-1 p-5">
                    <p className="text-xs font-semibold text-primary uppercase tracking-wide mb-1">
                      {new Date(event.date).toLocaleDateString('en-AU', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </p>
                    <h3 className="text-base font-bold text-foreground mb-2 leading-snug">
                      {event.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed flex-1 line-clamp-3">
                      {event.description}
                    </p>
                    {event.registrationLink && (
                      <div className="mt-4">
                        <a
                          href={event.registrationLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block bg-primary text-white text-sm font-semibold px-4 py-2 rounded-md hover:bg-primary/90 transition-colors"
                        >
                          Register
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. Stats strip */}
      <section className="bg-primary py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-10 text-center text-white">
            <div>
              <dt className="text-base font-medium text-white/80 uppercase tracking-wide mb-2">
                Members
              </dt>
              <dd className="text-5xl font-extrabold">{stats.members}+</dd>
            </div>
            <div>
              <dt className="text-base font-medium text-white/80 uppercase tracking-wide mb-2">
                Years Active
              </dt>
              <dd className="text-5xl font-extrabold">{stats.yearsActive}</dd>
            </div>
            <div>
              <dt className="text-base font-medium text-white/80 uppercase tracking-wide mb-2">
                Partners
              </dt>
              <dd className="text-5xl font-extrabold">{stats.partners}</dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
