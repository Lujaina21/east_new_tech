import React from 'react';
import NewsTicker from '../components/home/NewsTicker';
import HeroSection from '../components/home/HeroSection';
import ImpactSection from '../components/home/ImpactSection';
import ServicesOverview from '../components/home/ServicesOverview';
import SuccessPartners from '../components/home/SuccessPartners';
import CTASection from '../components/home/CTASection';

export default function Home() {
  return (
    <div>
      <NewsTicker />
      <HeroSection />
      <ServicesOverview />
      <ImpactSection />
      <SuccessPartners />
      <CTASection />
    </div>
  );
}