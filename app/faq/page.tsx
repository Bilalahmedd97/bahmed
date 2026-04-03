import Link from 'next/link';
import { faqItems } from '@/lib/data';
import FAQAccordion from '@/components/FAQAccordion';

export default function FAQPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="flex items-center justify-center bg-primary min-h-[50vh]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center text-white">
          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight mb-3">
            Frequently Asked Questions
          </h1>
          <p className="text-xl sm:text-2xl font-medium text-white/90">
            Everything you need to know about Beta Alpha Psi Swinburne
          </p>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FAQAccordion items={faqItems} />
        </div>
      </section>

      {/* Still have questions? */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Still have questions?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Can&apos;t find the answer you&apos;re looking for? Reach out to our team and we&apos;ll
            be happy to help.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-primary text-white font-semibold px-10 py-4 rounded-md hover:bg-primary/90 transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
