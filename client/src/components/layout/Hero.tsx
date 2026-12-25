export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[520px] w-full items-end overflow-hidden bg-[#3a2d22] sm:min-h-[600px] lg:min-h-[680px] xl:min-h-[740px]"
    >
      {/* Background image */}
      <img
        src="/images/fashion-hero.png"
        alt="Elegant fashion model wearing an embroidered outfit"
        className="absolute inset-0 h-full w-full object-cover object-[58%_center] sm:object-center"
        fetchPriority="high"
      />

      {/* Dark overlay for readable text */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-black/5 md:bg-gradient-to-r md:from-black/65 md:via-black/30 md:to-transparent" />

      {/* Hero content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] justify-center px-5 pb-14 pt-24 text-center sm:px-8 sm:pb-16 md:justify-start md:px-10 md:pb-20 md:text-left lg:px-14 lg:pb-24">
        <div className="w-full max-w-xl lg:max-w-2xl">
          <h1
            id="hero-heading"
            className="font-serif text-4xl font-medium leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
          >
            Stylish Fashion
          </h1>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#e8c99e] sm:text-base sm:leading-8 md:mx-0 md:text-lg lg:text-xl">
            Fashion is more than clothing — it’s a way to express your
            personality, celebrate culture, and embrace confidence.
          </p>

          <a
            href="/collections"
            className="mt-7 inline-flex min-h-12 items-center justify-center bg-[#c5a880] px-7 py-3 text-sm font-medium tracking-wide text-[#211b15] transition-colors duration-300 hover:bg-[#d6bb96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#3a2d22] sm:px-9 sm:text-base"
          >
            Explore Collection
          </a>
        </div>
      </div>
    </section>
  );
}