import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/94716868440"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl"
      style={{
        background: "linear-gradient(135deg, #25d366, #128c7e)",
      }}
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={26} className="text-cream" />
    </a>
  );
};

export default WhatsAppButton;
