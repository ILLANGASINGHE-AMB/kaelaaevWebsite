import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Flower2,
  Car,
  Wind,
  Wifi,
  UtensilsCrossed,
  Coffee,
} from "lucide-react";

const amenities = [
  { icon: Flower2, label: "Garden & Nature", desc: "Beautiful gardens with tropical flowers" },
  { icon: Car, label: "Free Parking", desc: "Complimentary on-site parking" },
  { icon: Wind, label: "Air Conditioning", desc: "Climate-controlled comfort" },
  { icon: Wifi, label: "High-Speed WiFi", desc: "Stay connected seamlessly" },
  { icon: UtensilsCrossed, label: "Room Service", desc: "In-room dining available" },
  { icon: Coffee, label: "Breakfast Options", desc: "Paid breakfast with local cuisine" },
];

const AmenitiesSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="amenities"
      className="relative py-28 overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: "url('/images/garden.jpg')" }}
      />
      <div className="overlay-dark" />

      <div className="relative z-10 max-w-5xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-body text-gold text-xs tracking-[0.4em] uppercase mb-4">
            Experience
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-cream font-light">
            Resort Amenities
          </h2>
          <div className="divider-gold mt-6" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          {amenities.map(({ icon: Icon, label, desc }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass-card p-6 text-center group hover:bg-cream/10 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 border border-gold/30 text-gold group-hover:bg-gold group-hover:text-charcoal transition-all duration-300">
                <Icon size={22} />
              </div>
              <h3 className="font-serif text-cream text-lg mb-1">{label}</h3>
              <p className="font-body text-cream/50 text-xs">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AmenitiesSection;
