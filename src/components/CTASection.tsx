import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const CTASection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-32 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: "url('/images/sunset.jpg')" }}
      />
      <div className="overlay-jungle" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-body text-gold text-xs tracking-[0.4em] uppercase mb-6">
            Your Escape Awaits
          </p>
          <h2 className="font-serif text-4xl md:text-6xl text-cream font-light leading-tight mb-4">
            Ready to Escape<br />Into the Wild?
          </h2>
          <div className="divider-gold my-8" />
          <p className="font-body text-cream/60 text-sm max-w-md mx-auto mb-10">
            Reserve your sanctuary in the jungle. Limited rooms for an exclusive experience.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://www.booking.com/hotel/lk/kaelaaev-resort.html"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-resort"
            >
              Book on Booking.com
            </a>
            <a
              href="https://www.agoda.com/en-ie/resort-h30126450/hotel/anuradhapura-lk.html?cid=1844104&ds=iE5YsfwFlouSqztB"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-resort"
            >
              Book on Agoda
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
