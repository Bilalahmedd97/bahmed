import Link from 'next/link';

export default function HeroSection() {
  return (
    <section
      className="flex items-center justify-center bg-primary"
      style={{ minHeight: '70vh' }}
    >
      <div className="max-w-4xl mx-auto px-6 py-20 text-center text-white">
        <h1 className="text-5xl sm:text-6xl font-bold tracking-tight mb-3">
          Beta Alpha Psi
        </h1>
        <p className="text-xl sm:text-2xl font-medium text-white/90 mb-6">
          Swinburne University Chapter
        </p>
        <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-10">
          Connecting accounting and finance students with industry excellence
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact"
            className="inline-block bg-white text-primary font-semibold px-8 py-3 rounded-md hover:bg-white/90 transition-colors"
          >
            Join Us
          </Link>
          <Link
            href="/about"
            className="inline-block border-2 border-white text-white font-semibold px-8 py-3 rounded-md hover:bg-white/10 transition-colors"
          >
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
}
