import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Wifi, Wind, UtensilsCrossed, Car } from "lucide-react";

const rooms = [
  {
    title: "Eco Clay Room",
    description: "Traditional earthen walls meet modern comfort. Warm ambient lighting and handcrafted decor create an authentic jungle stay.",
    image: "/images/room1.jpg",
    features: ["Twin Beds", "A/C", "En-suite"],
  },
  {
    title: "Nature Retreat Room",
    description: "A cozy sanctuary with earthy tones and natural textures. Unwind in rustic elegance surrounded by the sounds of the wild.",
    image: "/images/room2.jpg",
    features: ["Double Bed", "Private", "Couples"],
  },
  {
    title: "Jungle Cabin",
    description: "Your own private cabin nestled among the trees. Step out to your veranda and breathe in pure wilderness.",
    image: "/images/building.jpg",
    features: ["Private Veranda", "Eco-Built", "Nature View"],
  },
];

const sharedAmenities = [
  { icon: Wind, label: "Air Conditioned" },
  { icon: Wifi, label: "Free WiFi" },
  { icon: UtensilsCrossed, label: "Room Service" },
  { icon: Car, label: "Free Parking" },
];

const AccommodationSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="rooms" className="section-padding bg-card relative">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-body text-gold text-xs tracking-[0.4em] uppercase mb-4">
            Accommodations
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground font-light">
            Your Jungle Haven
          </h2>
          <div className="divider-gold mt-6" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {rooms.map((room, i) => (
            <motion.div
              key={room.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.2 }}
              className="group bg-background border border-border overflow-hidden hover:shadow-xl transition-shadow duration-500"
            >
              <div className="relative overflow-hidden h-72">
                <img
                  src={room.image}
                  alt={room.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl text-foreground mb-2">{room.title}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">
                  {room.description}
                </p>
                <div className="flex gap-2 flex-wrap">
                  {room.features.map((f) => (
                    <span
                      key={f}
                      className="font-body text-[10px] tracking-wider uppercase px-3 py-1 bg-sand text-foreground/80 rounded-full"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Shared amenities */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="flex justify-center gap-10 mt-14 flex-wrap"
        >
          {sharedAmenities.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2 text-muted-foreground">
              <Icon size={16} />
              <span className="font-body text-xs tracking-wider">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AccommodationSection;
