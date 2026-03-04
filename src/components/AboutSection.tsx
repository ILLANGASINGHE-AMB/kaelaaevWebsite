import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Leaf, Heart, TreePine } from "lucide-react";

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding bg-background relative overflow-hidden">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-body text-gold text-xs tracking-[0.4em] uppercase mb-4">
            Our Story
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground font-light">
            A Sanctuary in the Wild
          </h2>
          <div className="divider-gold mt-6" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative">
              <img
                src="/images/building2.jpg"
                alt="kaelaaev Resort nestled in the jungle"
                className="w-full h-[500px] object-cover"
                loading="lazy"
              />
              <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 hidden lg:block">
                <p className="font-display text-3xl font-light">4.9</p>
                <p className="font-body text-xs tracking-wider uppercase">Google Rating</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <p className="font-display text-2xl text-foreground italic leading-relaxed">
              Deep within the ancient forests of Mihintale, where morning mist dances through centuries-old trees, 
              lies a retreat unlike any other.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed">
              kaelaaev is more than a resort — it's an immersion into the soul of Sri Lanka's wilderness. 
              Wake to the symphony of exotic birdsong, feel the cool jungle breeze on your skin, and let 
              the rhythm of nature restore what the modern world has worn away.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed">
              Every detail has been thoughtfully crafted to honor the land — from our eco-conscious architecture 
              that breathes with the jungle, to our commitment to sustainable luxury that leaves nothing but 
              footprints of wonder.
            </p>

            <div className="flex gap-8 pt-4">
              {[
                { icon: Leaf, label: "Eco-Friendly" },
                { icon: Heart, label: "Romantic" },
                { icon: TreePine, label: "Nature-First" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="text-center">
                  <div className="amenity-icon mx-auto mb-2">
                    <Icon size={20} />
                  </div>
                  <p className="font-body text-xs text-muted-foreground tracking-wider uppercase">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
