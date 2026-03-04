import { MapPin, Phone, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-charcoal text-cream/70 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-display text-3xl text-cream mb-1">kaelaaev</h3>
            <p className="text-cream/40 text-sm mb-4">කැලෑව · Jungle Eco Resort</p>
            <p className="font-body text-sm leading-relaxed text-cream/50">
              A hidden luxury eco-retreat in the heart of Mihintale, Sri Lanka.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-cream text-lg mb-4">Explore</h4>
            <div className="space-y-2">
              {["About", "Rooms", "Amenities", "Gallery", "Reviews", "Location"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="block font-body text-sm text-cream/50 hover:text-gold transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-cream text-lg mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <MapPin size={14} className="text-gold shrink-0" />
                <span className="font-body text-sm">Kanadara Road, Mihintale, Sri Lanka</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={14} className="text-gold shrink-0" />
                <a href="tel:+94716868440" className="font-body text-sm hover:text-gold transition-colors">
                  +94 71 686 8440
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={14} className="text-gold shrink-0" />
                <span className="font-body text-sm">info@kaelaaev.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-cream/10 pt-8 text-center">
          <p className="font-body text-xs text-cream/30">
            © {new Date().getFullYear()} kaelaaev Jungle Eco Resort. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
