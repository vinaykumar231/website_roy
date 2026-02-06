import { Snowflake, Phone, Mail } from "lucide-react";

const Footer = () => {
  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-gradient-primary rounded-lg p-2">
                <Snowflake className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold">ROY ENTERPRISES</span>
            </div>
            <p className="text-background/60 text-sm leading-relaxed mb-4">
              Your trusted partner for all AC and home appliance services.
              Fast • Reliable • Affordable.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-4 text-background/80">
              Quick Links
            </h4>
            <div className="flex flex-col gap-2">
              {["Home", "Services", "AMC", "Gallery", "Contact"].map((link) => (
                <button
                  key={link}
                  onClick={() => handleNavClick(`#${link.toLowerCase()}`)}
                  className="text-left text-background/60 hover:text-background text-sm transition-colors"
                >
                  {link}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-4 text-background/80">
              Contact
            </h4>
            <div className="flex flex-col gap-3">
              <a
                href="tel:+917738450050"
                className="flex items-center gap-2 text-background/60 hover:text-background text-sm transition-colors"
              >
                <Phone className="h-4 w-4" />
                +91 7738450050
              </a>
              <a
                href="tel:+917645914024"
                className="flex items-center gap-2 text-background/60 hover:text-background text-sm transition-colors"
              >
                <Phone className="h-4 w-4" />
                +91 7645914024
              </a>
              <a
                href="mailto:royenterprises90@gmail.com"
                className="flex items-center gap-2 text-background/60 hover:text-background text-sm transition-colors"
              >
                <Mail className="h-4 w-4" />
                royenterprises90@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 pt-8 text-center">
          <p className="text-background/40 text-sm">
            © {new Date().getFullYear()} Roy Enterprises. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
