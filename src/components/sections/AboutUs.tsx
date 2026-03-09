
"use client";

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function AboutUs() {
  const aboutImg = PlaceHolderImages.find(img => img.id === 'about-office');

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl">
            {aboutImg?.imageUrl && (
              <Image
                src={aboutImg.imageUrl}
                alt="About PT Global Einstein"
                fill
                className="object-cover"
                data-ai-hint={aboutImg.imageHint}
              />
            )}
            <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
          </div>
          
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-secondary font-bold tracking-[0.2em] uppercase text-sm">Company Profile</h2>
              <h3 className="text-4xl lg:text-5xl font-bold text-slate-900 leading-tight font-headline">
                Membangun Masa Depan dengan <span className="text-primary">Inovasi Presisi</span>
              </h3>
            </div>
            
            <p className="text-lg text-slate-600 leading-relaxed">
              PT Global Einstein adalah perusahaan konsultan arsitektur dan teknologi yang berdedikasi untuk menghadirkan solusi desain paling inovatif di era modern. Kami percaya bahwa setiap struktur harus mencerminkan harmoni antara estetika abadi dan fungsionalitas teknologi tinggi.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-2 border-l-2 border-secondary pl-4">
                <h4 className="text-3xl font-bold text-primary">150+</h4>
                <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Proyek Selesai</p>
              </div>
              <div className="space-y-2 border-l-2 border-secondary pl-4">
                <h4 className="text-3xl font-bold text-primary">12</h4>
                <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Negara Jangkauan</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
