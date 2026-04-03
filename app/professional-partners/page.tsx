import Link from 'next/link';
import { professionalPartners } from '@/lib/data';

export default function ProfessionalPartnersPage() {
  return (
    <>
      {/* 1. Hero Section */}
      <section className="flex items-center justify-center bg-primary min-h-[50vh]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center text-white">
          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight mb-3">
            Professional Partners
          </h1>
          <p className="text-xl sm:text-2xl font-medium text-white/90">
            Our industry connections in accounting, finance, and advisory
          </p>
        </div>
      </section>

      {/* 2. Intro Section */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-lg leading-relaxed text-gray-600">
            Our professional partners are leading accounting, advisory, and financial services
            firms who work with Beta Alpha Psi Swinburne to connect students with real career
            opportunities. From networking events to graduate recruitment, our partners play a
            vital role in our members' career journeys.
          </p>
        </div>
      </section>

      {/* 3. Partners Listing Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
            Our Professional Partners
          </h2>
          <div className="space-y-6">
            {professionalPartners.map((partner) => (
              <div
                key={partner.id}
                className="flex flex-col sm:flex-row gap-6 items-start bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow"
              >
                {/* Partner Name Box - Left Side */}
                <div className="flex-shrink-0 w-full sm:w-[200px]">
                  <div className="bg-gray-50 border border-gray-200 rounded-lg h-[100px] flex items-center justify-center">
                    <h3 className="text-center text-xl font-bold text-gray-800 px-4">
                      {partner.name}
                    </h3>
                  </div>
                </div>

                {/* Description - Right Side */}
                <div className="flex-1">
                  <p className="text-gray-600 text-base leading-relaxed">
                    {partner.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Call to Action */}
      <section className="py-16 bg-primary">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-4xl font-bold mb-4">
            Interested in becoming a partner?
          </h2>
          <Link
            href="/contact"
            className="inline-block bg-white text-primary font-semibold px-10 py-4 rounded-md hover:bg-white/90 transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
