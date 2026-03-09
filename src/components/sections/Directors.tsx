
"use client";

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Linkedin, Mail } from 'lucide-react';

const directors = [
  {
    name: "Dr. Albert Einstein Jr.",
    role: "Chief Executive Officer",
    img: "director-1",
    bio: "Visionary leader with 20+ years in futuristic urban planning."
  },
  {
    name: "Ir. Elsa Globalina",
    role: "Chief Technology Officer",
    img: "director-2",
    bio: "Pioneer of digital twins and AI-integrated architectural systems."
  }
];

export function Directors() {
  return (
    <section id="directors" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
          <h2 className="text-secondary font-bold tracking-[0.2em] uppercase text-sm">Leadership</h2>
          <h3 className="text-4xl lg:text-5xl font-bold font-headline">Dewan Direksi</h3>
          <p className="text-lg text-slate-600">
            Dipimpin oleh para pakar yang memiliki hasrat mendalam terhadap inovasi dan integritas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {directors.map((dir, idx) => {
            const img = PlaceHolderImages.find(p => p.id === dir.img);
            return (
              <div key={idx} className="group bg-slate-50 rounded-[2rem] p-8 flex flex-col items-center text-center hover:bg-primary transition-colors duration-500">
                <div className="relative w-48 h-48 rounded-full overflow-hidden mb-6 border-4 border-white shadow-xl ring-4 ring-primary/5">
                  {img?.imageUrl && (
                    <Image
                      src={img.imageUrl}
                      alt={dir.name}
                      fill
                      className="object-cover"
                      data-ai-hint={img.imageHint}
                    />
                  )}
                </div>
                <h4 className="text-2xl font-bold font-headline group-hover:text-white transition-colors">{dir.name}</h4>
                <p className="text-secondary font-semibold uppercase tracking-widest text-xs mb-4">{dir.role}</p>
                <p className="text-slate-500 group-hover:text-white/70 transition-colors mb-6">{dir.bio}</p>
                <div className="flex gap-4">
                  <button className="p-3 bg-white rounded-full text-primary hover:bg-secondary hover:text-primary transition-all shadow-sm">
                    <Linkedin size={18} />
                  </button>
                  <button className="p-3 bg-white rounded-full text-primary hover:bg-secondary hover:text-primary transition-all shadow-sm">
                    <Mail size={18} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
