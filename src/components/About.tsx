import React from 'react';
import { motion } from 'motion/react';
import { Award, Users, CloudRain as Smile } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl z-10 scale-95 hover:scale-100 transition-transform duration-500">
              <img
                src="https://images.unsplash.com/photo-1576091160550-217359f49f4c?q=80&w=2070&auto=format&fit=crop"
                alt="Our Modern Clinic"
                className="w-full aspect-[4/3] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Experience Badge */}
            <div className="absolute -bottom-10 -right-10 bg-blue-600 text-white p-8 rounded-3xl shadow-2xl z-20 animate-bounce-slow">
              <div className="text-5xl font-bold mb-1">20+</div>
              <div className="text-sm font-medium uppercase tracking-widest opacity-80">Years of<br />Excellence</div>
            </div>
            {/* Background pattern */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-100/50 rounded-full blur-2xl z-0"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-card p-10 md:p-14 border-white/60"
          >
            <span className="text-[var(--color-primary-blue)] font-bold uppercase tracking-widest text-sm mb-4 block">
              About DentalCare
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight">
              A Premium Dental Experience <br />
              <span className="text-[var(--color-primary-blue)]">For Your Family</span>
            </h2>
            <p className="text-lg text-[var(--color-text-light)] mb-8 leading-relaxed">
              At DentalCare, we believe that every smile tells a story. Since 2004, 
              we've been dedicated to providing excellence in dentistry within our state-of-the-art facility. 
            </p>

            <div className="space-y-6">
              <div className="flex gap-4 p-4 rounded-2xl bg-white/20 hover:bg-white/40 border border-white/40 transition-all">
                <div className="h-10 w-10 rounded-xl bg-blue-100 flex items-center justify-center text-[var(--color-primary-blue)] shrink-0 shadow-sm">
                  <Award size={20} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900 mb-1">Elite Specialists</h4>
                  <p className="text-[var(--color-text-light)] text-xs">Our doctors are graduates from top medical universities with decades of experience.</p>
                </div>
              </div>
              <div className="flex gap-4 p-4 rounded-2xl bg-white/20 hover:bg-white/40 border border-white/40 transition-all">
                <div className="h-10 w-10 rounded-xl bg-teal-100 flex items-center justify-center text-[var(--color-accent-teal)] shrink-0 shadow-sm">
                  <Smile size={20} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900 mb-1">Patient-Centric Care</h4>
                  <p className="text-[var(--color-text-light)] text-xs">We use the latest pain-management techniques to ensure your visit is comfortable.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
