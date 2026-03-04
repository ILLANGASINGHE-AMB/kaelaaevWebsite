import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Rooms", href: "#rooms" },
  { label: "Amenities", href: "#amenities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Location", href: "#location" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-charcoal/95 backdrop-blur-md py-3 shadow-lg"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <img src="/images/logo.png" alt="kaelaaev logo" className="h-12 w-auto" />
          <div className="flex flex-col leading-none">
            <span className="font-serif text-xl text-cream tracking-wider">kaelaaev</span>
            <span className="text-[10px] text-gold font-body tracking-[0.3em] uppercase">
              Jungle Eco Resort
            </span>
          </div>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-cream/80 hover:text-gold text-xs font-body tracking-[0.2em] uppercase transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://www.booking.com/hotel/lk/kaelaaev-resort.html"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary-resort text-xs py-2.5 px-6"
          >
            Book Now
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-cream"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-charcoal/98 backdrop-blur-lg px-6 pb-8 pt-4"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-cream/80 hover:text-gold text-sm font-body tracking-[0.15em] uppercase transition-colors border-b border-cream/5"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://www.booking.com/hotel/lk/kaelaaev-resort.html"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-resort text-xs mt-4 w-full text-center"
            >
              Book Now
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
