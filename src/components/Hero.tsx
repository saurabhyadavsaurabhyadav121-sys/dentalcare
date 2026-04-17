import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center pt-28 pb-12 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-card p-10 md:p-14 border-white/60 bg-white/60"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[var(--color-primary-blue)]/10 text-[var(--color-primary-blue)] font-bold mb-6 backdrop-blur-sm border border-[var(--color-primary-blue)]/20 uppercase tracking-widest text-xs">
            Premium Dental Care
          </span>
          <h1 className="text-5xl md:text-6xl font-extrabold text-[var(--color-text-dark)] leading-[1.1] mb-6">
            Perfect Smiles <br />
            Begin With <span className="text-[var(--color-primary-blue)]">Care.</span>
          </h1>
          <p className="text-lg text-[var(--color-text-light)] mb-8 max-w-lg leading-relaxed">
            Experience world-class dental treatments with our pain-free technology 
            and expert dentists. We ensure your comfort at every single step.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="bg-[var(--color-accent-teal)] text-white px-8 py-4 rounded-full font-bold text-lg hover:opacity-90 transition-all flex items-center justify-center gap-2 group shadow-xl hover:shadow-[var(--color-accent-teal)]/20"
            >
              Book Appointment
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#services"
              className="bg-white/40 backdrop-blur-md text-[var(--color-text-dark)] border border-white/60 px-8 py-4 rounded-full font-bold text-lg hover:bg-white/60 transition-all flex items-center justify-center gap-2"
            >
              Our Services
            </a>
          </div>

          <div className="mt-12 flex items-center gap-6">
            <div className="flex items-center gap-2 text-white/90">
              <CheckCircle className="text-blue-400" size={20} />
              <span className="font-medium">20+ Years Exp.</span>
            </div>
            <div className="flex items-center gap-2 text-white/90">
              <CheckCircle className="text-blue-400" size={20} />
              <span className="font-medium">Painless Care</span>
            </div>
            <div className="flex items-center gap-2 text-white/90">
              <CheckCircle className="text-blue-400" size={20} />
              <span className="font-medium">Modern Tech</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="hidden md:block relative"
        >
          {/* Decorative element */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-teal-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          
          <div className="relative rounded-[40px] overflow-hidden border-8 border-white/10 shadow-2xl backdrop-blur-sm">
            <img 
              src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=2070&auto=format&fit=crop" 
              alt="Professional Dentist"
              className="w-full aspect-[4/5] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
