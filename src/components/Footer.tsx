import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Heart, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <a href="#home" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-[var(--color-primary-blue)] rounded-lg flex items-center justify-center text-white font-bold text-xl group-hover:bg-[#0855A1] transition-colors">
                D
              </div>
              <span className="text-2xl font-bold tracking-tight text-white hover:text-[var(--color-primary-blue)] transition-colors">
                Dental<span className="text-[var(--color-accent-teal)]">Care</span>
              </span>
            </a>
            <p className="leading-relaxed text-sm opacity-80">
              Providing exceptional dental care since 2004. Our clinic is dedicated to bringing you the best technology and expert care.
            </p>
            <div className="flex gap-4">
              <a href="#" className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[var(--color-primary-blue)] hover:text-white transition-all border border-white/10"><Facebook size={18} /></a>
              <a href="#" className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[var(--color-primary-blue)] hover:text-white transition-all border border-white/10"><Twitter size={18} /></a>
              <a href="#" className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[var(--color-primary-blue)] hover:text-white transition-all border border-white/10"><Instagram size={18} /></a>
              <a href="#" className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[var(--color-primary-blue)] hover:text-white transition-all border border-white/10"><Linkedin size={18} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-xl mb-8">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="hover:text-blue-500 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-blue-500 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-blue-500 transition-colors">Our Services</a></li>
              <li><a href="#testimonials" className="hover:text-blue-500 transition-colors">Testimonials</a></li>
              <li><a href="#contact" className="hover:text-blue-500 transition-colors">Book Appointment</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-xl mb-8">Our Services</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-blue-500 transition-colors">Teeth Whitening</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Root Canal Therapy</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Orthodontic Braces</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Clear Aligners</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Dental Implants</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-xl mb-8">Contact Info</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <MapPin className="text-blue-600 shrink-0" size={20} />
                <span>123 Dentistry Lane, <br />New York, NY 10001, USA</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="text-blue-600 shrink-0" size={20} />
                <span>+1 (555) 000-1234</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="text-blue-600 shrink-0" size={20} />
                <span>care@dentalcare.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row items-center justify-between gap-6 text-sm">
          <p>© {currentYear} DentalCare Clinic. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span>Made with</span>
            <Heart size={16} className="text-red-500 fill-red-500" />
            <span>for better smiles</span>
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
