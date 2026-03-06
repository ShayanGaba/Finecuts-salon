import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { Star, Users, Award, Clock } from 'lucide-react';

const stats = [
  { icon: Star, value: 4.9, suffix: '★', label: 'Average Rating' },
  { icon: Users, value: 255, suffix: '+', label: 'Happy Clients' },
  { icon: Award, value: 10, suffix: '+', label: 'Years Experience' },
  { icon: Clock, value: 7, suffix: ' Days', label: 'Open Weekly' },
];

const Counter = ({
  value,
  suffix,
  isInView,
}: {
  value: number;
  suffix: string;
  isInView: boolean;
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const duration = 3000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current * 10) / 10);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span className="text-4xl lg:text-5xl font-bold text-primary">
      {value % 1 !== 0 ? count.toFixed(1) : Math.floor(count)}
      {suffix}
    </span>
  );
};

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="about"
      className="section-padding bg-secondary/30 relative overflow-hidden"
      ref={ref}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <p className="text-primary font-semibold tracking-widest uppercase mb-4">About Us</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
              Abu Dhabi's{' '}
              <span className="text-gradient-gold">Finest Grooming</span>
            </h2>

            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              At Fine Cuts Gents Salon, we believe every gentleman deserves to look and feel his
              absolute best. Our skilled team brings precision, care, and a genuine passion for
              grooming to every single appointment.
            </p>

            <blockquote className="border-l-4 border-primary pl-6 py-4 mb-8 bg-primary/5 rounded-r-lg">
              <p className="font-display text-xl italic text-foreground">
                "Because great grooming starts with an even greater team."
              </p>
            </blockquote>

            <p className="text-muted-foreground leading-relaxed">
              With over a decade of experience and a relentless focus on quality, we've built the
              trust of 255+ clients across Abu Dhabi. Cleanliness, consistency, and character —
              that's what sets us apart.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/shop-1.jpg"
                alt="Fine Cuts Gents Salon Interior"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            </div>
            <div className="absolute -z-10 -top-6 -right-6 w-full h-full rounded-3xl border-2 border-primary/30" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-20"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="glass-card p-6 text-center">
              <stat.icon className="w-8 h-8 text-primary mx-auto mb-4" />
              <Counter value={stat.value} suffix={stat.suffix} isInView={isInView} />
              <p className="text-muted-foreground mt-2">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};