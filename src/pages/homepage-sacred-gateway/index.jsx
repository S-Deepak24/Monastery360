import React from 'react';
import HeroSection from './components/HeroSection';
import ValueProposition from './components/ValueProposition';
import InteractiveMap from './components/InteractiveMap';
import FeaturedJourneys from './components/FeaturedJourneys';
import CulturalCalendar from './components/CulturalCalendar';
import CommunityShowcase from './components/CommunityShowcase';

const HomepageSacredGateway = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section with Monastery Showcase */}
      <HeroSection />
      
      {/* Value Proposition - Where Ancient Wisdom Meets Modern Exploration */}
      <ValueProposition />
      
      {/* Interactive Map of Sikkim Monasteries */}
      <InteractiveMap />
      
      {/* Featured Spiritual Journeys */}
      <FeaturedJourneys />
      
      {/* Live Cultural Calendar Widget */}
      <CulturalCalendar />
      
      {/* Community Stories & Preservation Projects */}
      <CommunityShowcase />
    </div>
  );
};

export default HomepageSacredGateway;