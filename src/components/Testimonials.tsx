import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Business Executive',
    text: 'I was always terrified of dentists, but the team at DentalCare made me feel so comfortable. The results of my teeth whitening were amazing! Highly recommend their professional services to everyone.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop'
  },
  {
    name: 'Michael Chen',
    role: 'Software Engineer',
    text: 'The orthodontic treatment I received was top-notch. They explained every step clearly and the clear aligners worked much faster than I expected. Professional and affordable!',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop'
  },
  {
    name: 'Emily Davis',
    role: 'Graphic Designer',
    text: 'A truly painless root canal! I couldn\'t believe how easy it was. The clinic is beautiful and the technology they use is really impressive. Best dental experience I\'ve had in years.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop'
  }
];

export function Testimonials() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-[var(--color-primary-blue)] font-bold uppercase tracking-widest text-sm mb-4 block">
              Patient Review
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight">
              What Our Happy <br />
              <span className="text-[var(--color-accent-teal)]">Patients Say</span>
            </h2>
            <p className="text-lg text-[var(--color-text-light)] mb-12 leading-relaxed">
              We take pride in our patient satisfaction. Read about the experiences 
              of those who have chosen DentalCare for their oral health.
            </p>
            
            <div className="flex gap-4">
              <button
                onClick={prev}
                className="h-14 w-14 rounded-full border border-white bg-white/40 backdrop-blur-md flex items-center justify-center text-slate-600 hover:bg-[var(--color-primary-blue)] hover:text-white transition-all active:scale-95 shadow-sm"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={next}
                className="h-14 w-14 rounded-full border border-white bg-white/40 backdrop-blur-md flex items-center justify-center text-slate-600 hover:bg-[var(--color-primary-blue)] hover:text-white transition-all active:scale-95 shadow-sm"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>

          <div className="relative h-[450px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9, x: 50 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9, x: -50 }}
                transition={{ duration: 0.4 }}
                className="glass-card p-12 flex flex-col gap-8 w-full border-white/60"
              >
                <div className="flex items-center justify-between">
                  <div className="bg-[var(--color-primary-blue)] h-16 w-16 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
                    <Quote size={32} />
                  </div>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={20} className="fill-yellow-500 text-yellow-500" />
                    ))}
                  </div>
                </div>

                <p className="text-lg italic text-[var(--color-text-dark)] leading-relaxed font-medium">
                  "{testimonials[index].text}"
                </p>

                <div className="flex items-center gap-4 mt-auto">
                  <img
                    src={testimonials[index].image}
                    alt={testimonials[index].name}
                    className="h-14 w-14 rounded-2xl object-cover ring-4 ring-white shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="text-lg font-bold text-slate-900">{testimonials[index].name}</h4>
                    <p className="text-[var(--color-accent-teal)] font-medium text-xs uppercase tracking-widest">{testimonials[index].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
            
            {/* Background decorative square */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] border-2 border-slate-100 rounded-[50px] opacity-50"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
