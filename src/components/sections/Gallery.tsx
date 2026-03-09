"use client";

import React, { useState } from 'react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Gallery() {
  const [items, setItems] = useState(() => {
    // Ambil beberapa gambar dari placeholder
    const baseImages = PlaceHolderImages.filter(img => 
      img.id.startsWith('gallery') || img.id.startsWith('project') || img.id.startsWith('service')
    );
    return baseImages.slice(0, 6);
  });

  const nextSlide = () => {
    setItems((prev) => {
      const newItems = [...prev];
      const first = newItems.shift();
      if (first) newItems.push(first);
      return newItems;
    });
  };

  const prevSlide = () => {
    setItems((prev) => {
      const newItems = [...prev];
      const last = newItems.pop();
      if (last) newItems.unshift(last);
      return newItems;
    });
  };

  return (
    <section id="gallery" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Decorations - Matching Hero Style */}
      <div className="absolute top-0 right-0 w-64 h-64 opacity-20 pointer-events-none">
        <div className="absolute top-0 right-0 w-[300px] h-10 bg-primary -rotate-45 translate-x-20 translate-y-10" />
        <div className="absolute top-10 right-0 w-[300px] h-10 bg-secondary -rotate-45 translate-x-24 translate-y-14" />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="space-y-4">
            <h2 className="text-primary font-bold tracking-[0.2em] uppercase text-sm">Portfolio</h2>
            <h3 className="text-4xl lg:text-5xl font-bold font-headline text-slate-900">Galeri Karya</h3>
          </div>
          <p className="max-w-md text-slate-500 text-lg">
            Eksplorasi mahakarya arsitektur yang menggabungkan presisi teknis dengan estetika biru muda yang menenangkan.
          </p>
        </div>

        <div className="slider-container shadow-2xl bg-slate-100">
          <ul className="gallery-slider">
            {items.map((item, index) => (
              <li 
                key={`${item.id}-${index}`} 
                className="gallery-item"
                style={{ backgroundImage: `url(${item.imageUrl})` }}
              >
                <div className="gallery-content">
                  <h2 className="text-3xl lg:text-4xl font-bold font-headline mb-4 uppercase">
                    {item.description.split(' ').slice(0, 2).join(' ')}
                  </h2>
                  <p className="text-sm lg:text-base opacity-90 mb-6 leading-relaxed">
                    {item.description}. Proyek prestisius yang mengedepankan fungsionalitas dan desain modern yang abadi.
                  </p>
                  <Button variant="outline" className="bg-white/10 border-white text-white hover:bg-white hover:text-primary transition-all rounded-full px-6">
                    Lihat Detail <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
          
          <div className="gallery-nav">
            <button className="gallery-btn" onClick={prevSlide}>
              <ChevronLeft size={24} />
            </button>
            <button className="gallery-btn" onClick={nextSlide}>
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Background Decorations */}
      <div className="absolute -bottom-20 -left-20 w-80 h-80 z-0 opacity-10 pointer-events-none">
        <div className="w-full h-full bg-primary rounded-full blur-[100px]" />
      </div>
    </section>
  );
}
