import React from 'react';
import { motion } from 'motion/react';
import { UserCheck, Zap, Shield, Wallet } from 'lucide-react';

const features = [
  {
    title: 'Experienced Dentists',
    description: 'Our team consists of board-certified specialists with decades of hands-on clinical experience.',
    icon: <UserCheck size={28} />,
    color: 'bg-blue-600'
  },
  {
    title: 'Advanced Tech',
    description: 'We utilize digital X-rays, 3D scanning, and laser treatments for faster and more accurate results.',
    icon: <Zap size={28} />,
    color: 'bg-teal-500'
  },
  {
    title: 'Painless Treatment',
    description: 'No more dental anxiety. Our sophisticated anesthesia and techniques ensure a pain-free experience.',
    icon: <Shield size={28} />,
    color: 'bg-indigo-600'
  },
  {
    title: 'Affordable Pricing',
    description: 'Premium care shouldn\'t break the bank. We offer transparent pricing and flexible payment plans.',
    icon: <Wallet size={28} />,
    color: 'bg-blue-400'
  }
];

export function WhyChooseUs() {
  return (
    <section className="py-24 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--color-primary-blue)]/5 rounded-full blur-[100px] -mr-48 -mt-48"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[var(--color-accent-teal)]/5 rounded-full blur-[100px] -ml-48 -mb-48"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8 text-center md:text-left">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-[var(--color-primary-blue)] font-bold uppercase tracking-widest text-sm mb-4 block"
            >
              Why Choose Our Clinic
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold leading-tight text-[var(--color-text-dark)]"
            >
              Excellence In Every <span className="text-[var(--color-primary-blue)]">Treatment</span> We Provide
            </motion.h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-8 group transition-all duration-500 hover:-translate-y-2 border-white"
            >
              <div className={`h-16 w-16 mb-8 rounded-2xl ${feature.color} flex items-center justify-center text-white scale-100 group-hover:scale-110 transition-transform shadow-lg shadow-blue-500/10`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 text-[var(--color-text-dark)]">{feature.title}</h3>
              <p className="text-[var(--color-text-light)] leading-relaxed text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
