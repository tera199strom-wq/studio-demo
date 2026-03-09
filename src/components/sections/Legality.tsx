
"use client";

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Legality() {
  const certs = PlaceHolderImages.filter(img => img.id.startsWith('legality-cert'));

  return (
    <section id="legality" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/3 space-y-8">
            <div className="space-y-4">
              <h2 className="text-secondary font-bold tracking-[0.2em] uppercase text-sm">Legality</h2>
              <h3 className="text-4xl font-bold font-headline">Kepercayaan & Kepatuhan</h3>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Kami beroperasi dengan standar hukum tertinggi. Setiap proyek kami didukung oleh perizinan yang lengkap dan sertifikasi internasional yang menjamin keamanan serta kualitas kerja.
            </p>
            <div className="p-6 bg-primary/5 rounded-2xl border border-primary/10">
              <p className="text-sm italic text-primary/70">
                "Kepatuhan hukum adalah fondasi dari setiap kemitraan yang sukses di Global Einstein."
              </p>
            </div>
          </div>

          <div className="lg:w-2/3 grid grid-cols-2 md:grid-cols-3 gap-6">
            {certs.map((cert) => (
              <div key={cert.id} className="group relative aspect-[3/4] bg-slate-50 rounded-xl overflow-hidden border border-slate-100 hover:shadow-2xl transition-all duration-500">
                <Image
                  src={cert.imageUrl}
                  alt={cert.description}
                  fill
                  className="object-cover p-4 opacity-80 group-hover:opacity-100 transition-opacity"
                  data-ai-hint={cert.imageHint}
                />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
