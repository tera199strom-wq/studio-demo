
"use client";

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Linkedin, Mail } from 'lucide-react';

const directors = [
  {
    name: "LEONARDO ERNESTO, MSI",
    role: "Direktur Utama",
    email: "presdirglobal@yahoo.com",
    img: "director-1",
    bio: "Visionary leader with a passion for excellence and innovation."
  },
  {
    name: "YULIANA ERNI YUSNITA",
    role: "Direktur",
    email: "yuliana.erniyusnita@gmail.com",
    img: "director-2",
    bio: "Dedicated professional focusing on strategic development and growth."
  },
  {
    name: "EDDY SUPRIADI",
    role: "Komisaris Utama",
    email: "eddysupriadi52@gmail.com",
    img: "about-office", // Using another relevant placeholder
    bio: "Senior advisor providing strategic oversight and governance."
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

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {directors.map((dir, idx) => {
            const img = PlaceHolderImages.find(p => p.id === dir.img);
            return (
              <div key={idx} className="group bg-slate-50 rounded-[2rem] p-8 flex flex-col items-center text-center hover:bg-primary transition-colors duration-500">
                <div className="relative w-40 h-40 rounded-full overflow-hidden mb-6 border-4 border-white shadow-xl ring-4 ring-primary/5">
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
                <h4 className="text-xl font-bold font-headline group-hover:text-white transition-colors min-h-[3rem] flex items-center">{dir.name}</h4>
                <p className="text-secondary font-semibold uppercase tracking-widest text-xs mb-4">{dir.role}</p>
                <p className="text-slate-500 group-hover:text-white/70 transition-colors mb-6 text-sm">{dir.bio}</p>
                <div className="flex gap-4 mt-auto">
                  <button className="p-3 bg-white rounded-full text-primary hover:bg-secondary hover:text-primary transition-all shadow-sm">
                    <Linkedin size={18} />
                  </button>
                  <a 
                    href={`mailto:${dir.email}`}
                    className="p-3 bg-white rounded-full text-primary hover:bg-secondary hover:text-primary transition-all shadow-sm"
                    title={dir.email}
                  >
                    <Mail size={18} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
