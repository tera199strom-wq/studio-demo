
import React from 'react';
import Link from 'next/link';
import { Rocket, Instagram, Linkedin, Twitter, Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-white py-12 px-6">
      <div className="container mx-auto">
        <div className="bg-primary text-white rounded-[3rem] p-10 lg:p-16 shadow-2xl relative overflow-hidden group">
          {/* Decorative background element */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
          
          <div className="grid lg:grid-cols-4 gap-12 relative z-10">
            <div className="space-y-6 lg:col-span-1">
              <Link href="/" className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/10 flex items-center justify-center rounded-2xl backdrop-blur-sm border border-white/20">
                  <Rocket className="text-secondary w-7 h-7" />
                </div>
                <span className="font-headline font-bold text-2xl tracking-tighter">
                  GLOBAL EINSTEIN
                </span>
              </Link>
              <p className="text-white/60 leading-relaxed text-sm">
                Pelopor solusi arsitektur masa depan yang menggabungkan presisi sains dengan keindahan teknologi.
              </p>
              <div className="flex gap-4">
                {[Instagram, Linkedin, Twitter].map((Icon, idx) => (
                  <Link key={idx} href="#" className="w-11 h-11 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary hover:text-primary transition-all duration-300 border border-white/10">
                    <Icon size={20} />
                  </Link>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 lg:col-span-3 gap-8">
              <div>
                <h4 className="text-lg font-bold mb-6 text-secondary">Expertise</h4>
                <ul className="space-y-4 text-white/60 text-sm">
                  <li><Link href="#" className="hover:text-white transition-colors">Strategic Design</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Sustainable Systems</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Innovative Materials</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Digital Twins</Link></li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-bold mb-6 text-secondary">Company</h4>
                <ul className="space-y-4 text-white/60 text-sm">
                  <li><Link href="#" className="hover:text-white transition-colors">Tentang Kami</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Karir</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Visi & Misi</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Kontak</Link></li>
                </ul>
              </div>

              <div className="col-span-2 lg:col-span-1">
                <h4 className="text-lg font-bold mb-6 text-secondary">Contact Info</h4>
                <ul className="space-y-4 text-white/60 text-sm">
                  <li className="flex gap-3">
                    <MapPin className="w-5 h-5 text-secondary shrink-0" />
                    <span>EduCenter Building, BSD City, Tangerang</span>
                  </li>
                  <li className="flex gap-3">
                    <Phone className="w-5 h-5 text-secondary shrink-0" />
                    <span>+62 21 1234 5678</span>
                  </li>
                  <li className="flex gap-3">
                    <Mail className="w-5 h-5 text-secondary shrink-0" />
                    <span>info@globaleinstein.com</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-white/40 text-xs gap-4 relative z-10">
            <p>© 2024 PT Global Einstein. All rights reserved.</p>
            <div className="flex gap-8">
              <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
