import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Clock, Map as LucideMap } from 'lucide-react';

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[var(--color-primary-blue)] font-bold uppercase tracking-widest text-sm mb-4 block">
              Patient Portal
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight">
              Get In Touch <br />
              <span className="text-[var(--color-accent-teal)]">With Our Team</span>
            </h2>
            <p className="text-lg text-[var(--color-text-light)] mb-12 leading-relaxed">
              Have questions or want to schedule an appointment? Fill out the form 
              and our coordinator will get back to you shortly.
            </p>

            <div className="space-y-6 mb-12">
              <div className="flex gap-6 items-center">
                <div className="h-14 w-14 rounded-2xl bg-white/40 shadow-sm flex items-center justify-center text-[var(--color-primary-blue)] shrink-0 border border-white/60 backdrop-blur-md">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[var(--color-text-light)] uppercase tracking-widest mb-1">Clinic Phone</p>
                  <p className="text-xl font-bold text-[var(--color-text-dark)]">+1 (555) 000-1234</p>
                </div>
              </div>
              <div className="flex gap-6 items-center">
                <div className="h-14 w-14 rounded-2xl bg-white/40 shadow-sm flex items-center justify-center text-[var(--color-primary-blue)] shrink-0 border border-white/60 backdrop-blur-md">
                  <Clock size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[var(--color-text-light)] uppercase tracking-widest mb-1">Working Hours</p>
                  <p className="text-xl font-bold text-[var(--color-text-dark)]">Mon - Sat: 9:00 - 18:00</p>
                </div>
              </div>
            </div>

            {/* Google map placeholder */}
            <div className="map-container relative overflow-hidden group border-white/60">
              <div className="absolute inset-0 bg-white/20 flex flex-col items-center justify-center gap-4 group-hover:bg-white/40 transition-colors">
                 <LucideMap size={48} className="text-slate-400 opacity-50" />
                 <p className="text-[var(--color-text-light)] font-bold uppercase tracking-widest text-[10px]">Google Map View</p>
              </div>
              <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-md px-4 py-2 rounded-xl border border-white/60 text-xs font-bold text-slate-700 flex items-center gap-2">
                <MapPin size={14} className="text-[var(--color-primary-blue)]" />
                Find Us on Map
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10 md:p-14 border-white/60 relative"
          >
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20">
                <div className="w-20 h-20 bg-[var(--color-accent-teal)]/10 text-[var(--color-accent-teal)] rounded-full flex items-center justify-center mb-8 animate-bounce">
                  <Send size={32} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Message Sent!</h3>
                <p className="text-[var(--color-text-light)] max-w-xs mx-auto text-sm">Thank you for reaching out. We will contact you shortly.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-8 text-[var(--color-primary-blue)] font-bold hover:underline py-5 rounded-2xl hover:bg-blue-700transition-all flex items-center justify-center gap-3 shadow-xl active:scale-[0.98] disabled:opacity-50 text-sm"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[var(--color-text-light)] ml-1 uppercase tracking-wider">Full Name</label>
                    <input
                      required
                      type="text"
                      className="w-full bg-white/40 border border-white/60 rounded-2xl px-6 py-4 outline-none focus:bg-white/80 transition-all placeholder:text-slate-400 italic text-sm"
                      placeholder="Your Name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[var(--color-text-light)] ml-1 uppercase tracking-wider">Email</label>
                    <input
                      required
                      type="email"
                      className="w-full bg-white/40 border border-white/60 rounded-2xl px-6 py-4 outline-none focus:bg-white/80 transition-all placeholder:text-slate-400 italic text-sm"
                      placeholder="Your Email"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[var(--color-text-light)] ml-1 uppercase tracking-wider">Your Message</label>
                  <textarea
                    required
                    rows={4}
                    className="w-full bg-white/40 border border-white/60 rounded-2xl px-6 py-4 outline-none focus:bg-white/80 transition-all resize-none placeholder:text-slate-400 italic text-sm"
                    placeholder="How can we help?"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[var(--color-primary-blue)] text-white font-bold py-5 rounded-2xl hover:opacity-90 transition-all flex items-center justify-center gap-3 shadow-lg active:scale-[0.98] disabled:opacity-50"
                >
                  {isSubmitting ? 'Sending...' : 'Book Appointment'}
                  {!isSubmitting && <Send size={20} />}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
