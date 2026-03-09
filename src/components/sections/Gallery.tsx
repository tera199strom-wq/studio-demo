
"use client";

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Gallery() {
  const items = PlaceHolderImages.filter(img => img.id.startsWith('gallery') || img.id.startsWith('project-skyscraper'));

  return (
    <section id="gallery" className="py-24 bg-slate-900 text-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="space-y-4">
            <h2 className="text-secondary font-bold tracking-[0.2em] uppercase text-sm">Portfolio</h2>
            <h3 className="text-4xl lg:text-5xl font-bold font-headline">Galeri Karya</h3>
          </div>
          <p className="max-w-md text-white/60">
            Eksplorasi mahakarya arsitektur yang menggabungkan presisi Einstein dengan estetika global.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.slice(0, 6).map((item, idx) => (
            <div key={idx} className="group relative aspect-video overflow-hidden rounded-2xl cursor-pointer">
              <Image
                src={item.imageUrl}
                alt={item.description}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-125"
                data-ai-hint={item.imageHint}
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <div className="text-center p-6 transform translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
                  <h4 className="text-xl font-bold">{item.description}</h4>
                  <div className="w-12 h-1 bg-secondary mx-auto mt-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
