import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Scissors, Brush, Sparkles, Palette, Heart, Droplets, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Scissors,
    title: 'Premium Haircut',
    description: 'Expert precision cuts tailored to your style and face shape. Includes consultation and styling.',
    price: 'AED 50-80',
  },
  {
    icon: Brush,
    title: 'Beard Grooming & Styling',
    description: 'Professional beard shaping, trimming, and conditioning for the perfect look.',
    price: 'AED 40-60',
  },
  {
    icon: Sparkles,
    title: 'Royal Shave Experience',
    description: 'Traditional hot towel shave with premium products for ultimate relaxation.',
    price: 'AED 60',
  },
  {
    icon: Palette,
    title: 'Hair Color & Highlights',
    description: 'Professional coloring services from subtle highlights to complete transformations.',
    price: 'AED 100-150',
  },
  {
    icon: Heart,
    title: 'Facial Treatment',
    description: 'Rejuvenating facial treatments to keep your skin looking fresh and healthy.',
    price: 'AED 80-120',
  },
  {
    icon: Droplets,
    title: 'Hair Treatment & Spa',
    description: 'Deep conditioning and spa treatments to restore hair health and vitality.',
    price: 'AED 100+',
  },
];

export const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="services" className="section-padding bg-background relative" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background pointer-events-none" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-semibold tracking-widest uppercase mb-4">What We Offer</p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
            Our Premium <span className="text-gradient-gold">Services</span>
          </h2>
          <div className="w-24 h-1 bg-gold-gradient mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group glass-card p-8 hover-gold-glow cursor-pointer"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-8 h-8 text-primary" />
              </div>
              
              <h3 className="font-display text-2xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              
              <p className="text-muted-foreground mb-4 leading-relaxed">
                {service.description}
              </p>
              
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-primary">{service.price}</span>
                <span className="flex items-center gap-2 text-sm text-muted-foreground group-hover:text-primary transition-colors">
                  Learn More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
