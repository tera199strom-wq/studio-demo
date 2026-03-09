
"use client";

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Motivation() {
  const img1 = PlaceHolderImages.find(img => img.id === 'motivation-1');
  const img2 = PlaceHolderImages.find(img => img.id === 'motivation-2');

  return (
    <section id="motivation" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
          <h2 className="text-secondary font-bold tracking-[0.2em] uppercase text-sm">Our Motivation</h2>
          <h3 className="text-4xl lg:text-5xl font-bold font-headline">Filosofi Keunggulan</h3>
          <p className="text-lg text-slate-600">
            Dorongan kami berasal dari keinginan untuk melampaui batas-batas teknis, menciptakan mahakarya yang menginspirasi generasi mendatang.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
          <div className="relative group overflow-hidden rounded-[2.5rem] shadow-xl">
            <div className="aspect-[3/4] relative">
              {img1?.imageUrl && (
                <Image
                  src={img1.imageUrl}
                  alt="Motivation 1"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  data-ai-hint={img1.imageHint}
                />
              )}
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent flex flex-col justify-end p-10 text-white">
              <h4 className="text-2xl font-bold mb-2">Kolaborasi Inovatif</h4>
              <p className="text-white/80">Menyatukan pikiran cerdas untuk solusi yang belum pernah ada sebelumnya.</p>
            </div>
          </div>

          <div className="relative group overflow-hidden rounded-[2.5rem] shadow-xl md:translate-y-12">
            <div className="aspect-[3/4] relative">
              {img2?.imageUrl && (
                <Image
                  src={img2.imageUrl}
                  alt="Motivation 2"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  data-ai-hint={img2.imageHint}
                />
              )}
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent flex flex-col justify-end p-10 text-primary">
              <h4 className="text-2xl font-bold mb-2">Visi Tanpa Batas</h4>
              <p className="text-primary/80">Melihat apa yang tidak terlihat dan mewujudkannya dalam struktur nyata.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
