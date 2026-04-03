import Link from 'next/link';

export default function AboutPage() {
  return (
    <>
      {/* 1. Hero Section */}
      <section className="flex items-center justify-center bg-primary min-h-[50vh]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center text-white">
          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight mb-3">
            About Us
          </h1>
          <p className="text-xl sm:text-2xl font-medium text-white/90">
            Who we are and what we stand for.
          </p>
        </div>
      </section>

      {/* 2. What is Beta Alpha Psi? */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-5">
            What is Beta Alpha Psi?
          </h2>
          <p className="text-lg leading-relaxed text-gray-600 mb-6">
            Beta Alpha Psi is an international honorary organisation for financial information
            students and professionals. Founded in 1919 at the University of Illinois, it now has
            over 300 chapters worldwide.
          </p>
          <div className="space-y-4 text-base text-gray-600">
            <p className="flex items-start">
              <span className="text-primary font-bold mr-3">✓</span>
              <span>
                <strong>Recognition of Academic Excellence:</strong> Members are selected based on
                their outstanding academic performance in accounting and finance.
              </span>
            </p>
            <p className="flex items-start">
              <span className="text-primary font-bold mr-3">✓</span>
              <span>
                <strong>Professional Development:</strong> BAP equips students with real-world
                skills and industry connections essential for career success.
              </span>
            </p>
            <p className="flex items-start">
              <span className="text-primary font-bold mr-3">✓</span>
              <span>
                <strong>Ethics in Business:</strong> We uphold the highest standards of integrity
                and professional conduct in all endeavours.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* 3. Our Swinburne Chapter */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-5">
            Our Swinburne Chapter
          </h2>
          <p className="text-lg leading-relaxed text-gray-600 mb-8">
            The Swinburne University chapter was established to connect high-achieving accounting,
            finance, and information systems students with industry leaders. We host regular
            networking events, workshops, and professional development sessions.
          </p>
          <div className="bg-white rounded-lg border border-gray-200 p-8 shadow-sm">
            <p className="text-base text-gray-600 mb-3">
              <span className="font-semibold text-foreground">Location:</span> Melbourne, Swinburne
              University of Technology
            </p>
            <p className="text-base text-gray-600">
              <span className="font-semibold text-foreground">Mission:</span> To empower the next
              generation of accounting and finance professionals through academic excellence,
              professional networks, and ethical leadership.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Mission & Values */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
            Mission & Values
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {/* Card 1: Academic Excellence */}
            <div className="bg-white border-l-4 border-primary rounded-lg p-6 shadow-sm">
              <div className="flex items-start mb-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-md bg-primary text-white font-bold">
                    ★
                  </div>
                </div>
                <h3 className="text-xl font-bold text-foreground ml-4">Academic Excellence</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                We celebrate and reward outstanding academic performance in accounting and finance.
                Our members represent the top tier of their cohorts, setting standards of excellence
                across the university.
              </p>
            </div>

            {/* Card 2: Professional Development */}
            <div className="bg-white border-l-4 border-primary rounded-lg p-6 shadow-sm">
              <div className="flex items-start mb-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-md bg-primary text-white font-bold">
                    ⚡
                  </div>
                </div>
                <h3 className="text-xl font-bold text-foreground ml-4">Professional Development</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                We equip members with the skills and connections to launch successful careers. From
                Excel workshops to presentation training, we invest in your professional growth.
              </p>
            </div>

            {/* Card 3: Community & Belonging */}
            <div className="bg-white border-l-4 border-primary rounded-lg p-6 shadow-sm">
              <div className="flex items-start mb-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-md bg-primary text-white font-bold">
                    🤝
                  </div>
                </div>
                <h3 className="text-xl font-bold text-foreground ml-4">Community & Belonging</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                We foster an inclusive community that supports every member's journey. Build
                friendships, collaborate on projects, and create lasting professional networks.
              </p>
            </div>

            {/* Card 4: Integrity & Ethics */}
            <div className="bg-white border-l-4 border-primary rounded-lg p-6 shadow-sm">
              <div className="flex items-start mb-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-md bg-primary text-white font-bold">
                    ✓
                  </div>
                </div>
                <h3 className="text-xl font-bold text-foreground ml-4">Integrity & Ethics</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                We uphold the highest standards of professional conduct and ethical behaviour. Our
                values guide every decision and action within the chapter.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Membership Benefits */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
            Membership Benefits
          </h2>
          <div className="space-y-4">
            <div className="flex items-start p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
              <span className="flex-shrink-0 inline-flex items-center justify-center h-6 w-6 rounded-full bg-primary text-white font-bold text-sm mr-4 mt-0.5">
                ✓
              </span>
              <div>
                <h3 className="font-semibold text-foreground">Industry Networking Events</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Connect with Big 4 and mid-tier firms, industry leaders, and senior professionals
                </p>
              </div>
            </div>

            <div className="flex items-start p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
              <span className="flex-shrink-0 inline-flex items-center justify-center h-6 w-6 rounded-full bg-primary text-white font-bold text-sm mr-4 mt-0.5">
                ✓
              </span>
              <div>
                <h3 className="font-semibold text-foreground">Exclusive Job & Internship Opportunities</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Access to exclusive job postings and internship opportunities not advertised publicly
                </p>
              </div>
            </div>

            <div className="flex items-start p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
              <span className="flex-shrink-0 inline-flex items-center justify-center h-6 w-6 rounded-full bg-primary text-white font-bold text-sm mr-4 mt-0.5">
                ✓
              </span>
              <div>
                <h3 className="font-semibold text-foreground">Professional Development Workshops</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Training in financial modelling, Excel, presentation skills, and industry software
                </p>
              </div>
            </div>

            <div className="flex items-start p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
              <span className="flex-shrink-0 inline-flex items-center justify-center h-6 w-6 rounded-full bg-primary text-white font-bold text-sm mr-4 mt-0.5">
                ✓
              </span>
              <div>
                <h3 className="font-semibold text-foreground">Leadership & Committee Experience</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Take on leadership roles, develop management skills, and drive chapter initiatives
                </p>
              </div>
            </div>

            <div className="flex items-start p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
              <span className="flex-shrink-0 inline-flex items-center justify-center h-6 w-6 rounded-full bg-primary text-white font-bold text-sm mr-4 mt-0.5">
                ✓
              </span>
              <div>
                <h3 className="font-semibold text-foreground">International BAP Membership Recognition</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Join a global network of over 300,000 members across accounting and finance
                </p>
              </div>
            </div>

            <div className="flex items-start p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
              <span className="flex-shrink-0 inline-flex items-center justify-center h-6 w-6 rounded-full bg-primary text-white font-bold text-sm mr-4 mt-0.5">
                ✓
              </span>
              <div>
                <h3 className="font-semibold text-foreground">Social Events & Study Groups</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Build lasting friendships through social events and collaborative study sessions
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Call to Action */}
      <section className="py-16 bg-primary">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Ready to join?</h2>
          <p className="text-lg text-white/90 mb-8">
            Applications open every semester. Get in touch to find out how.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-primary font-semibold px-10 py-4 rounded-md hover:bg-white/90 transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
