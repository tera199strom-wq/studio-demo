
"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { 
  Menu, 
  X, 
  Rocket, 
  Info, 
  Lightbulb, 
  ShieldCheck, 
  Image as ImageIcon, 
  Users, 
  MessageSquare 
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'About Us', icon: Info, href: '#about' },
  { name: 'Motivasi', icon: Lightbulb, href: '#motivation' },
  { name: 'Legalitas', icon: ShieldCheck, href: '#legality' },
  { name: 'Gallery', icon: ImageIcon, href: '#gallery' },
  { name: 'Direksi', icon: Users, href: '#directors' },
  { name: 'AI Writer', icon: MessageSquare, href: '#insights' },
];

export function Navbar() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectorStyle, setSelectorStyle] = useState({});
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  const updateSelector = (index: number) => {
    const element = itemRefs.current[index];
    if (element) {
      setSelectorStyle({
        top: element.offsetTop + "px",
        left: element.offsetLeft + "px",
        height: element.offsetHeight + "px",
        width: element.offsetWidth + "px",
      });
    }
  };

  useEffect(() => {
    updateSelector(activeIndex);
    const handleResize = () => updateSelector(activeIndex);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [activeIndex]);

  // Scroll Spy Logic
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      
      navItems.forEach((item, idx) => {
        const section = document.querySelector(item.href);
        if (section) {
          const sectionTop = (section as HTMLElement).offsetTop;
          const sectionHeight = (section as HTMLElement).offsetHeight;

          if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            setActiveIndex(idx);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-primary shadow-lg lg:px-12 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 p-4 text-white group">
          <div className="relative">
            <Rocket className="w-8 h-8 text-secondary transition-transform group-hover:-translate-y-1 group-hover:rotate-12" />
            <div className="absolute -inset-1 bg-white/20 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <span className="font-headline font-bold text-xl tracking-tighter">
            GLOBAL EINSTEIN
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:block relative">
          <ul className="flex items-center m-0 p-0 list-none">
            <div 
              className="hori-selector absolute bg-white transition-all duration-500 ease-[cubic-bezier(0.68,-0.55,0.265,1.55)] mt-[10px] rounded-t-[15px] z-0"
              style={selectorStyle}
            >
              <div className="absolute w-[25px] h-[25px] bg-white -left-[25px] bottom-0 before:content-[''] before:absolute before:w-[50px] before:h-[50px] before:rounded-full before:bg-primary before:bottom-0 before:-left-[25px]" />
              <div className="absolute w-[25px] h-[25px] bg-white -right-[25px] bottom-0 before:content-[''] before:absolute before:w-[50px] before:h-[50px] before:rounded-full before:bg-primary before:bottom-0 before:-right-[25px]" />
            </div>

            {navItems.map((item, idx) => (
              <li 
                key={item.name} 
                ref={el => { itemRefs.current[idx] = el; }}
                className="relative"
              >
                <Link
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveIndex(idx);
                    const section = document.querySelector(item.href);
                    if (section) {
                      section.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className={cn(
                    "flex items-center gap-2 px-5 py-5 text-[15px] transition-all duration-500 relative z-10",
                    activeIndex === idx ? "text-primary font-bold scale-110" : "text-white/50 hover:text-white"
                  )}
                >
                  <item.icon size={18} className={cn("transition-transform", activeIndex === idx && "animate-bounce")} />
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile Nav Toggle */}
        <button
          className="lg:hidden p-4 text-white hover:bg-white/10 transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-0 bg-primary/95 backdrop-blur-md z-40 transition-transform duration-500 lg:hidden flex flex-col pt-24 px-6 gap-4",
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <ul className="flex flex-col gap-2">
          {navItems.map((item, idx) => (
            <li key={item.name} className="w-full">
              <Link
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveIndex(idx);
                  setMobileMenuOpen(false);
                  const section = document.querySelector(item.href);
                  if (section) {
                    section.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className={cn(
                  "flex items-center gap-4 p-4 rounded-xl text-lg font-medium transition-all",
                  activeIndex === idx ? "bg-white text-primary shadow-xl scale-105" : "text-white/70 hover:bg-white/10"
                )}
              >
                <item.icon size={24} />
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
