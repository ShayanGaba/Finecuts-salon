import { motion } from "framer-motion";
import { ChevronDown, Star, Users, Clock } from "lucide-react";
import { Button } from "./ui/button";
import heroImage from "/public/hero-img.jpg";

export const Hero = () => {
  const scrollToServices = () => {
    const element = document.querySelector("#services");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToBooking = () => {
    const element = document.querySelector("#booking");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-transparent to-background/50" />
      </div>

      <div className="absolute top-32 right-4 lg:right-12 flex flex-col gap-3 z-10">
        {[
          { icon: Star, text: "4.9★ Rating" },
          { icon: Users, text: "255+ Clients" },
          { icon: Clock, text: "Open 7 Days" },
        ].map((badge, index) => (
          <motion.div
            key={badge.text}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1 + index * 0.2 }}
            className="glass-card px-4 py-2 flex items-center gap-2"
          >
            <badge.icon className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground">
              {badge.text}
            </span>
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center lg:text-left">
        <div className="max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-primary font-semibold tracking-widest uppercase mb-4"
          >
            Abu Dhabi's Finest
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="font-display text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-foreground mb-6 leading-tight text-shadow"
          >
            Where Style
            <br />
            <span className="text-gradient-gold">Meets Precision</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
            className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl"
          >
            Abu Dhabi's Premier Men's Grooming Destination
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <Button variant="gold" size="xl" onClick={scrollToBooking}>
              Book Appointment
            </Button>
            <Button variant="goldOutline" size="xl" onClick={scrollToServices}>
              View Services
            </Button>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.button
          onClick={scrollToServices}
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
        >
          <span className="text-sm uppercase tracking-widest">Scroll</span>
          <ChevronDown className="w-6 h-6" />
        </motion.button>
      </motion.div>
    </section>
  );
};
