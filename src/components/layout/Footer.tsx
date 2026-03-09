
import React from 'react';
import Link from 'next/link';
import { Rocket, Instagram, Linkedin, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-primary text-white py-20">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-white/10 pb-20">
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-white/10 flex items-center justify-center rounded-lg">
                <Rocket className="text-secondary w-6 h-6" />
              </div>
              <span className="font-headline font-bold text-xl tracking-tighter">
                GLOBAL EINSTEIN
              </span>
            </Link>
            <p className="text-white/60 leading-relaxed">
              Precision architectural excellence for a modern world. Crafting the icons of tomorrow.
            </p>
            <div className="flex gap-4">
              {[Instagram, Linkedin, Twitter].map((Icon, idx) => (
                <Link key={idx} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary hover:text-primary transition-all duration-300">
                  <Icon size={20} />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Expertise</h4>
            <ul className="space-y-4 text-white/60">
              <li><Link href="#" className="hover:text-secondary transition-colors">Urban Planning</Link></li>
              <li><Link href="#" className="hover:text-secondary transition-colors">Interior Design</Link></li>
              <li><Link href="#" className="hover:text-secondary transition-colors">Landscape Architecture</Link></li>
              <li><Link href="#" className="hover:text-secondary transition-colors">Digital Twins</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-white/60">
              <li><Link href="#" className="hover:text-secondary transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-secondary transition-colors">Leadership</Link></li>
              <li><Link href="#" className="hover:text-secondary transition-colors">Careers</Link></li>
              <li><Link href="#" className="hover:text-secondary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Offices</h4>
            <ul className="space-y-4 text-white/60">
              <li>Jakarta, Indonesia</li>
              <li>Singapore, SG</li>
              <li>Tokyo, Japan</li>
              <li>London, UK</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:row-reverse md:flex-row justify-between items-center text-white/40 text-sm gap-4">
          <p>© 2024 PT Global Einstein. All rights reserved.</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
