import React from 'react';
import { Hero } from '../components/Hero';
import { AboutSection } from '../components/AboutSection';
import { StackSection } from '../components/StackSection';
import { WorksSection } from '../components/WorksSection';
import { CapabilitiesSection } from '../components/CapabilitiesSection';
import { GuestbookSection } from '../components/GuestbookSection';

export const HomePage: React.FC = () => {
  return (
    <main>
      <Hero />
      <AboutSection />
      <StackSection />
      <WorksSection />
      <CapabilitiesSection />
      <GuestbookSection />
    </main>
  );
};
