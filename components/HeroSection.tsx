import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="relative flex items-center justify-center min-h-[70vh] overflow-hidden">
      {/* Background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/hero-video.mov" type="video/quicktime" />
        <source src="/hero-video.mov" type="video/mp4" />
      </video>

      {/* Light overlay */}
      <div className="absolute inset-0 bg-white/30" />


      {/* Content */}
      <div className="absolute bottom-10 left-0 right-0 flex flex-col items-center gap-5 px-4">
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact"
            className="inline-block bg-white/30 backdrop-blur-sm border border-white/60 text-white font-semibold px-8 py-3 rounded-md transition-all duration-300 hover:bg-white hover:text-primary hover:border-white hover:shadow-lg"
          >
            Join Us
          </Link>
          <Link
            href="/about"
            className="inline-block bg-transparent backdrop-blur-sm border border-white/60 text-white font-semibold px-8 py-3 rounded-md transition-all duration-300 hover:bg-white hover:text-primary hover:border-white hover:shadow-lg"
          >
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
}
