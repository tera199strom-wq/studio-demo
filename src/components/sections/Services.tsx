"use client";

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { Compass, Layers, ShieldCheck, Zap } from 'lucide-react';

const services = [
  {
    title: "Strategic Design",
    description: "Holistic architectural strategies that balance functionality with breathtaking aesthetics.",
    icon: Compass,
    img: 'service-architecture'
  },
  {
    title: "Sustainable Systems",
    description: "Eco-conscious engineering ensuring your structures thrive in harmony with nature.",
    icon: ShieldCheck,
    img: 'service-interior'
  },
  {
    title: "Innovative Materials",
    description: "Leveraging next-generation materials for durability and unparalleled visual depth.",
    icon: Layers,
    img: 'project-skyscraper'
  },
  {
    title: "Fast-Track Delivery",
    description: "Efficient project management workflows that guarantee excellence on a modern timeline.",
    icon: Zap,
    img: 'project-museum'
  }
];

export function Services() {
  return (
    <section id="expertise" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-secondary">Our Expertise</h2>
          <h3 className="text-4xl lg:text-5xl font-bold">Curated Excellence in Every Detail</h3>
          <p className="text-muted-foreground text-lg">
            We provide a comprehensive suite of services tailored for the most demanding visionary clients.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => {
            const img = PlaceHolderImages.find(p => p.id === service.img);
            return (
              <Card key={idx} className="border-none shadow-none group bg-transparent">
                <CardContent className="p-0 space-y-6">
                  <div className="relative aspect-square rounded-2xl overflow-hidden mb-6 shadow-xl transition-transform duration-500 group-hover:scale-105 bg-muted">
                    {img?.imageUrl && (
                      <Image
                        src={img.imageUrl}
                        alt={img.description || service.title}
                        fill
                        className="object-cover"
                        data-ai-hint={img.imageHint}
                      />
                    )}
                    <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500" />
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                      <service.icon size={24} />
                    </div>
                    <h4 className="text-xl font-bold font-headline">{service.title}</h4>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
