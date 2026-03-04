import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero-jungle.jpg')" }}
      />
      <div className="overlay-jungle" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <img src="/images/logo.png" alt="kaelaaev logo" className="w-48 md:w-64 lg:w-72 mx-auto mb-4" />

          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl text-cream font-light tracking-wide leading-none">
            kaelaaev
          </h1>
          <p className="font-body text-cream/70 text-xs tracking-[0.35em] uppercase mt-4">
            Jungle Eco Resort
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-6"
        >
          <div className="divider-gold mb-6" />
          <p className="font-display text-cream/80 text-xl md:text-2xl italic max-w-lg">
            "Where the Jungle Whispers Luxury"
          </p>
          <p className="font-body text-cream/50 text-sm mt-3 max-w-md mx-auto">
            A hidden eco-retreat in the heart of Mihintale, Sri Lanka.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 mt-10"
        >
          <a
            href="https://www.booking.com/hotel/lk/kaelaaev-resort.html"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary-resort"
          >
            Book Your Escape
          </a>
          <a href="#about" className="btn-outline-resort">
            Explore the Resort
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-10 text-cream/40 animate-float"
        >
          <ChevronDown size={28} />
        </motion.a>
      </div>
    </section>
  );
};

export default HeroSection;
