import { Phone, Mail, MapPin, Instagram, Facebook } from "lucide-react";

const quickLinks = [
  { name: "Services", href: "#services" },
  { name: "Gallery", href: "#gallery" },
  { name: "Reviews", href: "#reviews" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

const TikTokIcon = () => (
  <svg
    className="w-5 h-5"
    fill="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

export const Footer = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-secondary border-t border-primary/20">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          <div>
            <h3 className="font-display text-2xl font-bold text-foreground mb-4">
              Fine <span className="text-primary">Cuts</span>
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Abu Dhabi's premier men's grooming destination. Where style meets
              precision, and every gentleman leaves looking and feeling his
              best.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                aria-label="Instagram"
                className="p-3 bg-background rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="p-3 bg-background rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                aria-label="TikTok"
                className="p-3 bg-background rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <TikTokIcon />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold text-foreground mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold text-foreground mb-6">
              Contact Info
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-muted-foreground">
                  F9HP+H4R – Al Nahyan – E19 02
                  <br />
                  Abu Dhabi, UAE
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a className="text-muted-foreground hover:text-primary transition-colors">
                  +971 XX XXX XXXX
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a
                  href="mailto:info@finecutssalon.com"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  info@finecutssalon.com
                </a>
              </li>
            </ul>
            <div className="mt-6 p-4 bg-background rounded-xl">
              <p className="text-sm font-medium text-foreground mb-2">
                Opening Hours
              </p>
              <p className="text-muted-foreground text-sm">
                Saturday – Friday: 10:00 AM – 10:00 PM
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-border py-6">
        <div className="container mx-auto px-4 lg:px-8">
          <p className="text-center text-muted-foreground text-sm">
            © {new Date().getFullYear()} Fine Cuts Gents Salon. All Rights
            Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
