
import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/sections/Hero';
import { AboutUs } from '@/components/sections/AboutUs';
import { Motivation } from '@/components/sections/Motivation';
import { Legality } from '@/components/sections/Legality';
import { Gallery } from '@/components/sections/Gallery';
import { Directors } from '@/components/sections/Directors';
import { Services } from '@/components/sections/Services';
import { Footer } from '@/components/layout/Footer';
import { Toaster } from '@/components/ui/toaster';

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <Navbar />
      <Hero />
      <AboutUs />
      <Services />
      <Motivation />
      <Legality />
      <Gallery />
      <Directors />
      <Footer />
      <Toaster />
    </main>
  );
}
