
"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { 
  Menu, 
  X, 
  Rocket, 
  LayoutDashboard, 
  Contact, 
  Layers, 
  Calendar, 
  BarChart3, 
  FileText 
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard, href: '#' },
  { name: 'Address Book', icon: Contact, href: '#' },
  { name: 'Components', icon: Layers, href: '#' },
  { name: 'Calendar', icon: Calendar, href: '#' },
  { name: 'Charts', icon: BarChart3, href: '#' },
  { name: 'Documents', icon: FileText, href: '#' },
];

export function Navbar() {
  const [activeIndex, setActiveIndex] = useState(1);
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

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-primary shadow-lg lg:px-12 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 p-4 text-white group">
          <Rocket className="w-8 h-8 text-secondary" />
          <span className="font-headline font-bold text-xl tracking-tighter">
            GLOBAL EINSTEIN
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:block relative" id="navbarSupportedContent">
          <ul className="flex items-center m-0 p-0 list-none">
            {/* Animated Selector */}
            <div 
              className="hori-selector absolute bg-white transition-all duration-500 ease-[cubic-bezier(0.68,-0.55,0.265,1.55)] mt-[10px] rounded-t-[15px]"
              style={selectorStyle}
            >
              {/* Left Curve Mask */}
              <div className="absolute w-[25px] h-[25px] bg-white -left-[25px] bottom-0 before:content-[''] before:absolute before:w-[50px] before:h-[50px] before:rounded-full before:bg-primary before:bottom-0 before:-left-[25px]" />
              {/* Right Curve Mask */}
              <div className="absolute w-[25px] h-[25px] bg-white -right-[25px] bottom-0 before:content-[''] before:absolute before:w-[50px] before:h-[50px] before:rounded-full before:bg-primary before:bottom-0 before:-right-[25px]" />
            </div>

            {navItems.map((item, idx) => (
              <li 
                key={item.name} 
                ref={el => { itemRefs.current[idx] = el; }}
                className={cn("relative", activeIndex === idx && "active")}
              >
                <Link
                  href={item.href}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "flex items-center gap-2 px-5 py-5 text-[15px] transition-all duration-500 relative z-10",
                    activeIndex === idx ? "text-primary font-semibold" : "text-white/50 hover:text-white"
                  )}
                >
                  <item.icon size={18} />
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile Nav Toggle */}
        <button
          className="lg:hidden p-4 text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-0 bg-primary z-40 transition-transform duration-500 lg:hidden flex flex-col pt-24 px-6 gap-4",
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="relative">
          <ul className="flex flex-col gap-2">
            {navItems.map((item, idx) => (
              <li key={item.name} className="w-full">
                <Link
                  href={item.href}
                  onClick={() => {
                    setActiveIndex(idx);
                    setMobileMenuOpen(false);
                  }}
                  className={cn(
                    "flex items-center gap-4 p-4 rounded-xl text-lg font-medium transition-colors",
                    activeIndex === idx ? "bg-white text-primary" : "text-white/70 hover:bg-white/10"
                  )}
                >
                  <item.icon size={24} />
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
