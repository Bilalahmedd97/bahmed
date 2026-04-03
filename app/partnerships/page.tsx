import Link from 'next/link';
import PartnerCard from '@/components/PartnerCard';
import { partners } from '@/lib/data';

export default function PartnershipsPage() {
  return (
    <>
      {/* 1. Hero Section */}
      <section className="flex items-center justify-center bg-primary min-h-[50vh]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center text-white">
          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight mb-3">
            Partnerships
          </h1>
          <p className="text-xl sm:text-2xl font-medium text-white/90">
            Building bridges between students and industry
          </p>
        </div>
      </section>

      {/* 2. Overview Section */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Why Partner with Beta Alpha Psi?
          </h2>
          <p className="text-lg leading-relaxed text-gray-600 mb-8">
            Partnering with Beta Alpha Psi Swinburne gives organisations direct access to
            high-calibre accounting, finance, and information systems students. Our partners
            participate in networking nights, guest lectures, and recruitment events.
          </p>

          {/* Benefits Grid */}
          <div className="grid gap-6 sm:grid-cols-2 mt-12">
            {/* Brand Exposure */}
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-md bg-primary text-white font-bold">
                    ★
                  </div>
                </div>
                <div className="ml-4 text-left">
                  <h3 className="text-lg font-semibold text-foreground">Brand Exposure</h3>
                  <p className="text-sm text-gray-600 mt-2">
                    Increase visibility among high-achieving students and the wider university community.
                  </p>
                </div>
              </div>
            </div>

            {/* Recruitment Pipeline */}
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-md bg-primary text-white font-bold">
                    ⚡
                  </div>
                </div>
                <div className="ml-4 text-left">
                  <h3 className="text-lg font-semibold text-foreground">Recruitment Pipeline</h3>
                  <p className="text-sm text-gray-600 mt-2">
                    Connect directly with top talent before they enter the job market.
                  </p>
                </div>
              </div>
            </div>

            {/* Networking Opportunities */}
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-md bg-primary text-white font-bold">
                    🤝
                  </div>
                </div>
                <div className="ml-4 text-left">
                  <h3 className="text-lg font-semibold text-foreground">Networking Opportunities</h3>
                  <p className="text-sm text-gray-600 mt-2">
                    Build meaningful relationships with future professionals in your industry.
                  </p>
                </div>
              </div>
            </div>

            {/* Speaking Engagements */}
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-md bg-primary text-white font-bold">
                    📢
                  </div>
                </div>
                <div className="ml-4 text-left">
                  <h3 className="text-lg font-semibold text-foreground">Speaking Engagements</h3>
                  <p className="text-sm text-gray-600 mt-2">
                    Showcase your expertise through workshops, panels, and technical talks.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Partners Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
            Our Partners
          </h2>
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {partners.map((partner) => (
              <PartnerCard
                key={partner.id}
                name={partner.name}
                logoUrl={partner.logoUrl}
                description={partner.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Call to Action */}
      <section className="py-16 bg-primary">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Interested in partnering with us?</h2>
          <p className="text-lg text-white/90 mb-8">
            Get in touch to discuss partnership opportunities and how we can work together.
          </p>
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
