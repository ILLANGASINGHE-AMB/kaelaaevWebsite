import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { X } from "lucide-react";

const images = [
  { src: "/images/building2.jpg", alt: "Resort cabin in the jungle", span: "col-span-2 row-span-2" },
  { src: "/images/room1.jpg", alt: "Eco clay room interior", span: "" },
  { src: "/images/garden.jpg", alt: "Garden with tropical flowers", span: "" },
  { src: "/images/board.jpg", alt: "kaelaaev entrance sign", span: "" },
  { src: "/images/room2.jpg", alt: "Nature retreat room", span: "" },
  { src: "/images/area-beauty.jpg", alt: "Mihintale sacred stupa at sunset", span: "col-span-2" },
  { src: "/images/building.jpg", alt: "Jungle cabin exterior", span: "" },
  { src: "/images/building3.jpg", alt: "Veranda seating area", span: "" },
];

const GallerySection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section id="gallery" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-body text-gold text-xs tracking-[0.4em] uppercase mb-4">Gallery</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground font-light">
            Moments of Wonder
          </h2>
          <div className="divider-gold mt-6" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[200px] md:auto-rows-[250px]">
          {images.map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`overflow-hidden cursor-pointer group ${img.span}`}
              onClick={() => setSelected(img.src)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal/95 p-6"
            onClick={() => setSelected(null)}
          >
            <button
              className="absolute top-6 right-6 text-cream/60 hover:text-cream transition-colors"
              onClick={() => setSelected(null)}
              aria-label="Close lightbox"
            >
              <X size={32} />
            </button>
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              src={selected}
              alt="Gallery lightbox"
              className="max-w-full max-h-[85vh] object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;
