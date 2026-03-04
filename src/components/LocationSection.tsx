import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Navigation } from "lucide-react";

const LocationSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="location" className="section-padding bg-background">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-body text-gold text-xs tracking-[0.4em] uppercase mb-4">
            Find Us
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground font-light">
            Your Journey Begins Here
          </h2>
          <div className="divider-gold mt-6" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="overflow-hidden border border-border">
              <iframe
                title="kaelaaev Resort Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.5!2d80.5!3d8.35!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOMKwMjEnMDAuMCJOIDgwwrAzMCcwMC4wIkU!5e0!3m2!1sen!2slk!4v1"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="space-y-8"
          >
            <div className="flex gap-4 items-start">
              <div className="amenity-icon shrink-0 mt-1">
                <MapPin size={20} />
              </div>
              <div>
                <h3 className="font-serif text-lg text-foreground mb-1">Address</h3>
                <p className="font-body text-muted-foreground text-sm">
                  Kanadara Road, Mihintale, Sri Lanka
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="amenity-icon shrink-0 mt-1">
                <Navigation size={20} />
              </div>
              <div>
                <h3 className="font-serif text-lg text-foreground mb-1">Google Plus Code</h3>
                <p className="font-body text-muted-foreground text-sm">
                  9G9F+M3 Mihintale, Sri Lanka
                </p>
              </div>
            </div>

            <div className="border-t border-border pt-6">
              <p className="font-display text-xl text-foreground italic leading-relaxed">
                "Just minutes away from Mihintale sacred sites and nature trails."
              </p>
              <p className="font-body text-sm text-muted-foreground mt-3">
                Mihintale is known as the cradle of Buddhism in Sri Lanka, offering ancient ruins, 
                sacred temples, and breathtaking hilltop views — all just a short drive from kaelaaev.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
