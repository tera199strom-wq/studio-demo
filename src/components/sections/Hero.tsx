"use client";

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { ArrowRight, Hexagon } from 'lucide-react';

export function Hero() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-abstract');
  const projectImg = PlaceHolderImages.find(img => img.id === 'project-skyscraper');

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#f0f4f8] pt-20">
      {/* Decorative Elements - Replicating the image style */}
      
      {/* Top Left Geometric Bars */}
      <div className="absolute top-0 left-0 w-80 h-80 z-0 opacity-90 pointer-events-none hidden md:block">
        <div className="absolute top-0 left-0 w-[400px] h-14 bg-[#ffcc00] -rotate-45 -translate-x-32 translate-y-4 shadow-sm" />
        <div className="absolute top-16 left-0 w-[400px] h-14 bg-[#003366] -rotate-45 -translate-x-28 translate-y-8 shadow-sm" />
        <div className="absolute top-32 left-0 w-[400px] h-14 bg-[#33cccc] -rotate-45 -translate-x-24 translate-y-12 shadow-sm" />
      </div>

      {/* Blue Wavy Abstract Shapes (Top Right and Bottom Left) */}
      <div className="absolute -top-10 -right-10 w-96 h-96 z-0 opacity-40 pointer-events-none">
        <div className="w-full h-full bg-gradient-to-br from-blue-400 to-blue-600 rounded-full blur-[80px] animate-pulse" />
      </div>
      <div className="absolute -bottom-20 -left-20 w-80 h-80 z-0 opacity-30 pointer-events-none">
        <div className="w-full h-full bg-gradient-to-tr from-cyan-400 to-blue-500 rounded-full blur-[60px]" />
      </div>

      {/* Background Texture (Blurred Hero Abstract) */}
      <div className="absolute inset-0 z-0 opacity-5 pointer-events-none">
        {heroImg?.imageUrl && (
          <Image
            src={heroImg.imageUrl}
            alt="texture"
            fill
            className="object-cover blur-3xl"
          />
        )}
      </div>
      
      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary font-semibold text-sm">
            <Hexagon size={16} />
            <span>Redefining Global Excellence</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-bold leading-tight tracking-tight text-slate-900">
            The spirit of <span className="text-primary">science</span> and technology
          </h1>
          
          <p className="text-xl text-slate-600 max-w-lg leading-relaxed">
            PT Global Einstein crafts sophisticated environments that blend cutting-edge technology with timeless architectural principles.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="rounded-full h-14 px-8 text-lg font-medium group shadow-lg">
              Explore Portfolio
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full h-14 px-8 text-lg font-medium border-slate-300 bg-white/50 backdrop-blur-sm">
              Our Vision
            </Button>
          </div>
        </div>

        {/* Circular Image Container - Based on User Request */}
        <div className="relative flex justify-center lg:justify-end">
          <div className="relative w-72 h-72 md:w-[540px] md:h-[540px] rounded-full border-[12px] md:border-[20px] border-white shadow-[0_25px_60px_-15px_rgba(0,0,0,0.2)] overflow-hidden bg-white animate-float z-10">
            {projectImg?.imageUrl && (
              <Image
                src={projectImg.imageUrl}
                alt={projectImg.description || 'Luxury Architecture'}
                fill
                className="object-cover scale-110"
                priority
                data-ai-hint={projectImg.imageHint}
              />
            )}
          </div>
          
          {/* Subtle Glow behind the circle */}
          <div className="absolute inset-0 bg-primary/10 rounded-full blur-[100px] -z-10 scale-125" />
          
          {/* Floating Accents */}
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-500/10 rounded-full blur-xl animate-pulse" />
          <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-cyan-500/10 rounded-full blur-xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
      </div>
    </section>
  );
}
