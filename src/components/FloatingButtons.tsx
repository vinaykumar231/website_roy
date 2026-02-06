import { MessageCircle, Phone } from "lucide-react";

const FloatingButtons = () => {
  return (
    <>
      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/917738450050?text=Hi%2C%20I%20need%20AC%20service"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-24 md:bottom-8 right-4 md:right-6 z-40 flex items-center gap-2 bg-whatsapp text-whatsapp-foreground p-4 rounded-full shadow-xl hover:scale-110 transition-transform"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full bg-whatsapp animate-pulse-ring pointer-events-none" />
      </a>

      {/* Mobile Fixed Bottom Call Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-gradient-primary shadow-xl">
        <a
          href="tel:+917738450050"
          className="flex items-center justify-center gap-2 text-primary-foreground font-bold py-4"
        >
          <Phone className="h-5 w-5" />
          Call Now — +91 7738450050
        </a>
      </div>
    </>
  );
};

export default FloatingButtons;
