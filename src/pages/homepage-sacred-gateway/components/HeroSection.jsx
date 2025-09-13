import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const monasteries = [
    {
      id: 1,
      name: "Rumtek Monastery",
      location: "East Sikkim",
      image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1200&h=800&fit=crop",
      description: "The Dharma Chakra Centre, seat of the 17th Karmapa",
      currentEvent: "Winter Meditation Retreat",
      eventDate: "Dec 15-22, 2024"
    },
    {
      id: 2,
      name: "Pemayangtse Monastery",
      location: "West Sikkim",
      image: "https://images.pexels.com/photos/8349833/pexels-photo-8349833.jpeg?w=1200&h=800&fit=crop",
      description: "Perfect Sublime Lotus, one of Sikkim's oldest monasteries",
      currentEvent: "Chaam Dance Festival",
      eventDate: "Jan 8-10, 2025"
    },
    {
      id: 3,
      name: "Enchey Monastery",
      location: "Gangtok",
      image: "https://images.pixabay.com/photo/2019/03/15/09/49/monastery-4056877_1280.jpg?w=1200&h=800&fit=crop",
      description: "The Solitary Temple above Gangtok",
      currentEvent: "Morning Prayer Sessions",
      eventDate: "Daily 5:30 AM"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % monasteries?.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % monasteries?.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + monasteries?.length) % monasteries?.length);
  };

  return (
    <section className="relative h-screen overflow-hidden bg-gradient-to-br from-primary/10 to-secondary/10">
      {/* Background Slider */}
      <div className="absolute inset-0">
        {monasteries?.map((monastery, index) => (
          <div
            key={monastery?.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Image
              src={monastery?.image}
              alt={monastery?.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
          </div>
        ))}
      </div>
      {/* Content Overlay */}
      <div className="relative z-10 h-full flex items-center">
        <div className="w-full max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-white space-y-8">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                    <Icon name="Mountain" size={24} className="text-primary-foreground" />
                  </div>
                  <span className="text-primary font-medium">Sacred Digital Preservation</span>
                </div>
                
                <h1 className="font-heading text-5xl lg:text-7xl font-bold leading-tight">
                  Where Ancient
                  <span className="block text-primary">Wisdom Meets</span>
                  Modern Exploration
                </h1>
                
                <p className="text-xl text-gray-200 max-w-2xl leading-relaxed">
                  Embark on a transformative journey through Sikkim's sacred monasteries. 
                  Experience centuries-old traditions through immersive digital preservation 
                  and mindful cultural exploration.
                </p>
              </div>

              {/* Current Monastery Info */}
              <div className="bg-black/40 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <h3 className="font-heading text-2xl font-semibold text-primary">
                      {monasteries?.[currentSlide]?.name}
                    </h3>
                    <p className="text-gray-300">{monasteries?.[currentSlide]?.description}</p>
                    <div className="flex items-center space-x-2 text-sm text-gray-400">
                      <Icon name="MapPin" size={16} />
                      <span>{monasteries?.[currentSlide]?.location}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-accent font-medium">
                      {monasteries?.[currentSlide]?.currentEvent}
                    </div>
                    <div className="text-xs text-gray-400">
                      {monasteries?.[currentSlide]?.eventDate}
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  variant="default" 
                  className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-3"
                  iconName="Compass"
                  iconPosition="left"
                >
                  Begin Sacred Journey
                </Button>
                <Link to="/virtual-sanctuary">
                  <Button 
                    variant="outline" 
                    className="border-white/30 text-white hover:bg-white/10 px-8 py-3"
                    iconName="Eye"
                    iconPosition="left"
                  >
                    Virtual Sanctuary Tour
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right Content - Monastery Cards */}
            <div className="hidden lg:block">
              <div className="space-y-4">
                {monasteries?.map((monastery, index) => (
                  <div
                    key={monastery?.id}
                    className={`bg-white/10 backdrop-blur-sm rounded-lg p-4 border transition-all duration-300 cursor-pointer ${
                      index === currentSlide
                        ? 'border-primary bg-primary/20 scale-105' :'border-white/20 hover:border-white/40'
                    }`}
                    onClick={() => setCurrentSlide(index)}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                        <Image
                          src={monastery?.image}
                          alt={monastery?.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-white truncate">
                          {monastery?.name}
                        </h4>
                        <p className="text-sm text-gray-300 truncate">
                          {monastery?.location}
                        </p>
                        <div className="text-xs text-accent mt-1">
                          {monastery?.currentEvent}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Navigation Controls */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex items-center space-x-4">
          <button
            onClick={prevSlide}
            className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
          >
            <Icon name="ChevronLeft" size={20} />
          </button>
          
          <div className="flex space-x-2">
            {monasteries?.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentSlide ? 'bg-primary' : 'bg-white/40'
                }`}
              />
            ))}
          </div>
          
          <button
            onClick={nextSlide}
            className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
          >
            <Icon name="ChevronRight" size={20} />
          </button>
        </div>
      </div>
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 right-8 z-20">
        <div className="flex flex-col items-center space-y-2 text-white/60">
          <span className="text-sm font-medium">Explore</span>
          <div className="w-px h-8 bg-white/40"></div>
          <Icon name="ChevronDown" size={20} className="animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;