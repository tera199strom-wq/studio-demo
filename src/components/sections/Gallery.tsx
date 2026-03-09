
"use client";

import React, { useState } from 'react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const galleryProjects = [
  {
    id: 'proj-1',
    title: 'Strategic Design',
    desc: 'Modern architectural design that balance functionality with breathtaking aesthetics.',
    imgId: 'service-architecture'
  },
  {
    id: 'proj-2',
    title: 'Sustainable Systems',
    desc: 'Luxury interior design and eco-conscious engineering ensuring harmony with nature.',
    imgId: 'service-interior'
  },
  {
    id: 'proj-3',
    title: 'Innovative Materials',
    desc: 'Modern skyscraper glass facade leveraging next-generation materials for durability.',
    imgId: 'project-skyscraper'
  },
  {
    id: 'proj-4',
    title: 'Fast-Track Delivery',
    desc: 'Corporate headquarters delivered with guaranteed excellence on a modern timeline.',
    imgId: 'gallery-4'
  },
  {
    id: 'proj-5',
    title: 'Urban Excellence',
    desc: 'Futuristic city planning and development for high-density living.',
    imgId: 'motivation-2'
  },
  {
    id: 'proj-6',
    title: 'Precision Bridges',
    desc: 'Modern bridge project showcasing the spirit of science and technology.',
    imgId: 'gallery-1'
  }
];

export function Gallery() {
  const [items, setItems] = useState(() => {
    return galleryProjects.map(proj => {
      const placeholder = PlaceHolderImages.find(img => img.id === proj.imgId);
      return {
        ...proj,
        imageUrl: placeholder?.imageUrl || '',
        imageHint: placeholder?.imageHint || ''
      };
    });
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
      {/* Decorative Decorations */}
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
            Mahakarya arsitektur yang menggabungkan presisi teknis dengan estetika modern.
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
                    {item.title}
                  </h2>
                  <p className="text-sm lg:text-base opacity-90 mb-6 leading-relaxed">
                    {item.desc}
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
