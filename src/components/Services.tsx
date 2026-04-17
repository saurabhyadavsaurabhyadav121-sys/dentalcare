import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Activity, ShieldCheck, HeartPulse, ExternalLink } from 'lucide-react';

const services = [
  {
    title: 'Teeth Whitening',
    description: 'Transform your smile with our professional whitening treatments that deliver instant results.',
    icon: <Sparkles className="text-[var(--color-primary-blue)]" size={32} />,
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=2070&auto=format&fit=crop'
  },
  {
    title: 'Root Canal',
    description: 'Specialized painless root canal therapy to save your natural teeth and relieve dental pain.',
    icon: <ShieldCheck className="text-[var(--color-accent-teal)]" size={32} />,
    image: 'https://images.unsplash.com/photo-1629909613654-28a3a7c4d4d0?q=80&w=2070&auto=format&fit=crop'
  },
  {
    title: 'Dental Braces',
    description: 'Get perfectly aligned teeth with clear aligners and traditional braces for all ages.',
    icon: <Activity className="text-[var(--color-primary-blue)]" size={32} />,
    image: 'https://images.unsplash.com/photo-1593054941402-d7447d197061?q=80&w=2070&auto=format&fit=crop'
  },
  {
    title: 'Dental Checkup',
    description: 'Comprehensive screening and cleaning to maintain your oral health and prevent issues.',
    icon: <HeartPulse className="text-[var(--color-accent-teal)]" size={32} />,
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=2070&auto=format&fit=crop'
  }
];

export function Services() {
  return (
    <section id="services" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[var(--color-primary-blue)] font-bold uppercase tracking-widest text-sm mb-4 block"
          >
            Specialized Treatments
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-slate-900 mb-6"
          >
            Our Professional Services
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card overflow-hidden transition-all duration-500 hover:-translate-y-2 border-white group"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
              </div>
              <div className="p-8">
                <div className="mb-4 inline-flex items-center justify-center h-12 w-12 rounded-xl bg-white shadow-sm">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-[var(--color-primary-blue)] transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-600 leading-relaxed text-sm mb-6">
                  {service.description}
                </p>
                <a
                  href="#contact"
                  className="text-[var(--color-primary-blue)] font-bold flex items-center gap-2 text-sm hover:gap-3 transition-all"
                >
                  Book Now <ExternalLink size={14} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
