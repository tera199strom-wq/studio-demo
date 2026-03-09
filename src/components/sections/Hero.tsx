"use client";

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { ArrowRight, Hexagon } from 'lucide-react';

export function Hero() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-abstract');

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background Abstract Shapes */}
      <div className="hero-blur-circle bg-primary/20 w-[600px] h-[600px] -top-20 -left-20 animate-float" />
      <div className="hero-blur-circle bg-secondary/30 w-[500px] h-[500px] bottom-0 -right-20" style={{ animationDelay: '2s' }} />
      
      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary font-medium text-sm">
            <Hexagon size={16} />
            <span>Redefining Global Excellence</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-bold leading-tight tracking-tight">
            Architecting the <span className="text-primary">Future</span> of Elegance
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
            PT Global Einstein crafts sophisticated environments that blend cutting-edge technology with timeless architectural principles.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="rounded-full h-14 px-8 text-lg font-medium group">
              Explore Portfolio
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full h-14 px-8 text-lg font-medium">
              Our Vision
            </Button>
          </div>
        </div>

        <div className="relative group perspective-1000 hidden lg:block">
          <div className="relative z-10 glass-morphism rounded-3xl p-4 overflow-hidden animate-float">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-muted">
              {heroImg?.imageUrl && (
                <Image
                  src={heroImg.imageUrl}
                  alt={heroImg.description || 'Luxury Architecture'}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                  data-ai-hint={heroImg.imageHint}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-60" />
            </div>
          </div>
          {/* Decorative elements */}
          <div className="absolute -bottom-6 -right-6 w-32 h-32 border-4 border-secondary rounded-full -z-10 animate-pulse" />
          <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary/20 rounded-xl -z-10 blur-sm" />
        </div>
      </div>
    </section>
  );
}
