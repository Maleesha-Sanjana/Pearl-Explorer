'use client';

import { useState } from 'react';
import AiAssistantWidget from '@/components/AiAssistantWidget';
import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';
import HotelsSection from '@/components/HotelsSection';
import JourneyModulesSection from '@/components/JourneyModulesSection';
import Navbar from '@/components/Navbar';
import PopularDestinations from '@/components/PopularDestinations';
import TestimonialsSection from '@/components/TestimonialsSection';
import TourGuidesSection from '@/components/TourGuidesSection';
import TripPlannerSection from '@/components/TripPlannerSection';

export default function LandingPageClient() {
  const [destinationSearch, setDestinationSearch] = useState('');
  const [aiChatOpen, setAiChatOpen] = useState(false);

  return (
    <>
      <Navbar />
      <main id="top" className="flex-1">
        <HeroSection onSearch={setDestinationSearch} />
        <PopularDestinations
          searchQuery={destinationSearch}
          onClearSearch={() => setDestinationSearch('')}
        />
        <TripPlannerSection />
        <TourGuidesSection />
        <HotelsSection />
        <JourneyModulesSection onOpenAiAssistant={() => setAiChatOpen(true)} />
        <TestimonialsSection />
      </main>
      <Footer />
      <AiAssistantWidget isOpen={aiChatOpen} onToggle={setAiChatOpen} />
    </>
  );
}
