
"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

function Counter({ end, duration = 2000 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [isVisible, end, duration]);

  return <span ref={elementRef}>{count}</span>;
}

export function AboutUs() {
  const aboutImg = PlaceHolderImages.find(img => img.id === 'about-office');

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl group">
            {aboutImg?.imageUrl && (
              <Image
                src={aboutImg.imageUrl}
                alt="About PT Global Einstein"
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
                data-ai-hint={aboutImg.imageHint}
              />
            )}
            <div className="absolute inset-0 bg-primary/10 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
          
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-secondary font-bold tracking-[0.2em] uppercase text-sm animate-fade-in-up">Company Profile</h2>
              <h3 className="text-4xl lg:text-5xl font-bold text-slate-900 leading-tight font-headline">
                Membangun Masa Depan dengan <span className="text-primary">Inovasi Presisi</span>
              </h3>
            </div>
            
            <p className="text-lg text-slate-600 leading-relaxed">
              PT Global Einstein adalah perusahaan konsultan arsitektur dan teknologi yang berdedikasi untuk menghadirkan solusi desain paling inovatif di era modern. Kami percaya bahwa setiap struktur harus mencerminkan harmoni antara estetika abadi dan fungsionalitas teknologi tinggi.
            </p>
            
            <div className="grid grid-cols-2 gap-8 pt-4">
              <div className="space-y-2 border-l-4 border-secondary pl-6 hover:translate-x-2 transition-transform duration-300">
                <h4 className="text-5xl font-bold text-primary">
                  <Counter end={150} />+
                </h4>
                <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">Proyek Selesai</p>
              </div>
              <div className="space-y-2 border-l-4 border-secondary pl-6 hover:translate-x-2 transition-transform duration-300">
                <h4 className="text-5xl font-bold text-primary">
                  <Counter end={12} />
                </h4>
                <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">Negara Jangkauan</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
