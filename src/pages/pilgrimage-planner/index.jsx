import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import JourneyTemplateCard from './components/JourneyTemplateCard';
import CustomizationPanel from './components/CustomizationPanel';
import ItineraryPreview from './components/ItineraryPreview';
import MindfulTravelToolkit from './components/MindfulTravelToolkit';

const PilgrimagePlanner = () => {
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [customization, setCustomization] = useState({
    physicalLevel: '',
    spiritualInterests: [],
    duration: '7',
    groupSize: '2',
    accommodationTypes: [],
    budgetRange: '',
    roomPreference: '',
    specialActivities: [],
    dietaryRequirements: [],
    transportation: '',
    startDate: '',
    guidePreference: '',
    specialRequirements: ''
  });
  const [generatedItinerary, setGeneratedItinerary] = useState(null);
  const [activeSection, setActiveSection] = useState('templates');

  const journeyTemplates = [
    {
      id: 'meditation-retreat',
      name: 'Seven-Day Meditation Retreat',
      icon: 'Circle',
      duration: '7 days',
      difficulty: 'Easy',
      description: 'Immerse yourself in daily meditation practices at peaceful monasteries, guided by experienced monks. Perfect for beginners and experienced practitioners seeking deeper spiritual connection.',
      monasteries: 5,
      locations: 'Gangtok, Rumtek, Phodong',
      suitableFor: 'Spiritual seekers, meditation practitioners',
      bestMonths: 'March-May, September-November',
      highlights: ['Daily meditation sessions', 'Monk teachings', 'Silent retreats', 'Mindful walking'],
      priceRange: { min: 25000, max: 35000 }
    },
    {
      id: 'festival-circuit',
      name: 'Festival Circuit Experience',
      icon: 'Calendar',
      duration: '10 days',
      difficulty: 'Moderate',
      description: 'Experience the vibrant spiritual festivals of Sikkim, from colorful mask dances to sacred ceremonies. Witness living traditions and participate in community celebrations.',
      monasteries: 8,
      locations: 'Multiple districts',
      suitableFor: 'Culture enthusiasts, photographers',
      bestMonths: 'February-March, October-November',
      highlights: ['Cham dances', 'Festival ceremonies', 'Local celebrations', 'Cultural immersion'],
      priceRange: { min: 40000, max: 55000 }
    },
    {
      id: 'architectural-heritage',
      name: 'Architectural Heritage Tour',
      icon: 'Building',
      duration: '12 days',
      difficulty: 'Moderate',
      description: 'Explore the stunning architecture of Sikkim\'s monasteries, from ancient Tibetan designs to modern Buddhist structures. Learn about construction techniques and symbolic meanings.',
      monasteries: 12,
      locations: 'All four districts',
      suitableFor: 'Architecture lovers, historians',
      bestMonths: 'April-June, September-October',
      highlights: ['Architectural studies', 'Historical insights', 'Photography tours', 'Expert guides'],
      priceRange: { min: 45000, max: 65000 }
    },
    {
      id: 'high-altitude-pilgrimage',
      name: 'High Altitude Pilgrimage',
      icon: 'Mountain',
      duration: '14 days',
      difficulty: 'Challenging',
      description: 'Journey to remote high-altitude monasteries accessible only by trekking. Experience the raw spiritual power of mountain sanctuaries and test your physical limits.',
      monasteries: 6,
      locations: 'North & East Sikkim',
      suitableFor: 'Adventure seekers, experienced trekkers',
      bestMonths: 'May-June, September-October',
      highlights: ['High-altitude trekking', 'Remote monasteries', 'Mountain views', 'Physical challenge'],
      priceRange: { min: 55000, max: 75000 }
    },
    {
      id: 'family-cultural',
      name: 'Family Cultural Journey',
      icon: 'Users',
      duration: '8 days',
      difficulty: 'Easy',
      description: 'A family-friendly exploration of Sikkim\'s monasteries with activities suitable for all ages. Educational programs for children and comfortable accommodations.',
      monasteries: 6,
      locations: 'Gangtok, Pelling, Namchi',
      suitableFor: 'Families with children, elderly travelers',
      bestMonths: 'March-May, October-December',
      highlights: ['Family activities', 'Educational programs', 'Easy accessibility', 'Cultural workshops'],
      priceRange: { min: 30000, max: 42000 }
    },
    {
      id: 'photography-expedition',
      name: 'Photography Expedition',
      icon: 'Camera',
      duration: '9 days',
      difficulty: 'Moderate',
      description: 'Capture the beauty of Sikkim\'s monasteries through your lens. Professional photography guidance, golden hour sessions, and access to photogenic locations.',
      monasteries: 10,
      locations: 'Scenic locations across Sikkim',
      suitableFor: 'Photographers, visual artists',
      bestMonths: 'April-May, September-November',
      highlights: ['Photography workshops', 'Golden hour shoots', 'Scenic locations', 'Professional guidance'],
      priceRange: { min: 38000, max: 52000 }
    }
  ];

  const sections = [
    { id: 'templates', name: 'Journey Templates', icon: 'Map' },
    { id: 'customize', name: 'Customize', icon: 'Settings' },
    { id: 'itinerary', name: 'Your Itinerary', icon: 'Calendar' },
    { id: 'toolkit', name: 'Travel Toolkit', icon: 'Package' }
  ];

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template);
    setActiveSection('customize');
  };

  const handleCustomize = (customizationData) => {
    // Generate mock itinerary based on template and customization
    const mockItinerary = {
      title: `Custom ${selectedTemplate?.name}`,
      description: `Personalized ${selectedTemplate?.duration} pilgrimage experience tailored to your preferences`,
      duration: parseInt(customizationData?.duration) || 7,
      monasteries: selectedTemplate?.monasteries,
      groupSize: parseInt(customizationData?.groupSize) || 2,
      difficulty: selectedTemplate?.difficulty,
      totalCost: selectedTemplate?.priceRange?.min + (Math.random() * (selectedTemplate?.priceRange?.max - selectedTemplate?.priceRange?.min)),
      accommodation: customizationData?.accommodationTypes?.includes('monastery') ? 'Monastery Guesthouses' : 'Eco-Lodges',
      transport: customizationData?.transportation === 'helicopter' ? 'Helicopter & Private Car' : 'Private Vehicle',
      meals: customizationData?.dietaryRequirements?.includes('Vegetarian') ? 'Vegetarian Meals' : 'Local Cuisine',
      days: generateMockDays(parseInt(customizationData?.duration) || 7),
      importantNotes: [
        'Carry valid ID proof for monastery visits',
        'Weather conditions may affect itinerary',
        'Respect photography restrictions in sacred areas',
        'Altitude acclimatization recommended for high-altitude locations'
      ]
    };
    
    setGeneratedItinerary(mockItinerary);
    setActiveSection('itinerary');
  };

  const generateMockDays = (duration) => {
    const mockDays = [];
    const monasteries = ['Rumtek Monastery', 'Enchey Monastery', 'Phodong Monastery', 'Tashiding Monastery', 'Pemayangtse Monastery'];
    
    for (let i = 0; i < duration; i++) {
      mockDays?.push({
        title: i === 0 ? 'Arrival & Orientation' : i === duration - 1 ? 'Departure & Reflection' : `${monasteries?.[i % monasteries?.length]} Visit`,
        location: i === 0 ? 'Gangtok' : i === duration - 1 ? 'Gangtok' : `${monasteries?.[i % monasteries?.length]} Area`,
        activities: [
          {
            time: '06:00',
            name: 'Morning Meditation',
            description: 'Start the day with peaceful meditation practice',
            icon: 'Circle',
            image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400'
          },
          {
            time: '09:00',
            name: 'Monastery Visit',
            description: 'Guided tour of the monastery complex and prayer halls',
            icon: 'Home',
            image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=400'
          },
          {
            time: '14:00',
            name: 'Cultural Learning',
            description: 'Interactive session with monks about Buddhist philosophy',
            icon: 'BookOpen'
          },
          {
            time: '17:00',
            name: 'Evening Prayer',
            description: 'Participate in evening prayer ceremony',
            icon: 'Heart'
          }
        ]
      });
    }
    
    return mockDays;
  };

  const handleBookItinerary = (itinerary) => {
    alert(`Booking functionality would be implemented here for: ${itinerary?.title}`);
  };

  const handleModifyItinerary = () => {
    setActiveSection('customize');
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Hero Section */}
      <section className="pt-24 pb-12 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Icon name="Compass" size={16} />
              <span>Sacred Journey Design Platform</span>
            </div>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Design Your Sacred
              <span className="text-primary block">Pilgrimage Journey</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Transform your monastery visit into a meaningful spiritual pilgrimage with our thoughtfully curated journey templates, 
              expert local guides, and mindful travel planning tools.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-card border border-border rounded-lg p-6 text-center monastery-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Icon name="Map" size={24} className="text-primary" />
              </div>
              <h3 className="font-semibold text-card-foreground mb-2">Curated Templates</h3>
              <p className="text-sm text-muted-foreground">Choose from expertly designed pilgrimage experiences</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6 text-center monastery-shadow">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Icon name="Users" size={24} className="text-accent" />
              </div>
              <h3 className="font-semibold text-card-foreground mb-2">Local Guides</h3>
              <p className="text-sm text-muted-foreground">Connect with verified cultural ambassadors</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6 text-center monastery-shadow">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Icon name="Heart" size={24} className="text-secondary" />
              </div>
              <h3 className="font-semibold text-card-foreground mb-2">Mindful Planning</h3>
              <p className="text-sm text-muted-foreground">Respectful and sustainable travel practices</p>
            </div>
          </div>
        </div>
      </section>
      {/* Navigation Tabs */}
      <section className="sticky top-16 z-40 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex overflow-x-auto">
            {sections?.map((section) => (
              <button
                key={section?.id}
                onClick={() => setActiveSection(section?.id)}
                className={`flex-1 min-w-0 flex items-center justify-center space-x-2 px-6 py-4 monastery-transition ${
                  activeSection === section?.id
                    ? 'bg-primary/10 text-primary border-b-2 border-primary' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <Icon name={section?.icon} size={18} />
                <span className="font-medium hidden sm:inline">{section?.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        {activeSection === 'templates' && (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="font-heading text-3xl font-bold text-foreground mb-4">
                Choose Your Sacred Journey Template
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Each template is carefully crafted to offer unique spiritual experiences while respecting local traditions and customs.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {journeyTemplates?.map((template) => (
                <JourneyTemplateCard
                  key={template?.id}
                  template={template}
                  onSelect={handleTemplateSelect}
                  isSelected={selectedTemplate?.id === template?.id}
                />
              ))}
            </div>

            {selectedTemplate && (
              <div className="text-center pt-8">
                <Button
                  variant="default"
                  onClick={() => setActiveSection('customize')}
                  className="bg-accent hover:bg-accent/90 text-accent-foreground"
                >
                  <Icon name="ArrowRight" size={16} className="mr-2" />
                  Customize Your Journey
                </Button>
              </div>
            )}
          </div>
        )}

        {activeSection === 'customize' && (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="font-heading text-3xl font-bold text-foreground mb-4">
                Customize Your Pilgrimage
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Tailor your journey to match your spiritual interests, physical abilities, and personal preferences.
              </p>
            </div>

            <CustomizationPanel
              selectedTemplate={selectedTemplate}
              onCustomize={handleCustomize}
              customization={customization}
              onUpdateCustomization={setCustomization}
            />
          </div>
        )}

        {activeSection === 'itinerary' && (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="font-heading text-3xl font-bold text-foreground mb-4">
                Your Personalized Itinerary
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Review your customized pilgrimage plan and make any final adjustments before booking.
              </p>
            </div>

            <ItineraryPreview
              itinerary={generatedItinerary}
              onBook={handleBookItinerary}
              onModify={handleModifyItinerary}
            />
          </div>
        )}

        {activeSection === 'toolkit' && (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="font-heading text-3xl font-bold text-foreground mb-4">
                Mindful Travel Toolkit
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Essential preparation guides to ensure your pilgrimage is respectful, safe, and spiritually enriching.
              </p>
            </div>

            <MindfulTravelToolkit />
          </div>
        )}
      </main>
      {/* Quick Links Section */}
      <section className="bg-muted/30 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-bold text-foreground mb-4">
              Continue Your Sacred Exploration
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover more ways to connect with Sikkim's monastic heritage and spiritual traditions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link
              to="/monastery-explorer"
              className="group bg-card border border-border rounded-lg p-6 monastery-transition hover-elevation"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 monastery-transition">
                <Icon name="Mountain" size={24} className="text-primary" />
              </div>
              <h3 className="font-semibold text-card-foreground mb-2">Explore Monasteries</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Discover detailed information about each monastery before your visit
              </p>
              <div className="flex items-center text-primary text-sm font-medium">
                <span>Learn More</span>
                <Icon name="ArrowRight" size={16} className="ml-2 group-hover:translate-x-1 monastery-transition" />
              </div>
            </Link>

            <Link
              to="/cultural-calendar"
              className="group bg-card border border-border rounded-lg p-6 monastery-transition hover-elevation"
            >
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 monastery-transition">
                <Icon name="Calendar" size={24} className="text-accent" />
              </div>
              <h3 className="font-semibold text-card-foreground mb-2">Festival Calendar</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Plan your visit around sacred festivals and ceremonies
              </p>
              <div className="flex items-center text-accent text-sm font-medium">
                <span>View Calendar</span>
                <Icon name="ArrowRight" size={16} className="ml-2 group-hover:translate-x-1 monastery-transition" />
              </div>
            </Link>

            <Link
              to="/virtual-sanctuary"
              className="group bg-card border border-border rounded-lg p-6 monastery-transition hover-elevation"
            >
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-secondary/20 monastery-transition">
                <Icon name="Eye" size={24} className="text-secondary" />
              </div>
              <h3 className="font-semibold text-card-foreground mb-2">Virtual Tours</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Experience monastery interiors through immersive virtual tours
              </p>
              <div className="flex items-center text-secondary text-sm font-medium">
                <span>Start Tour</span>
                <Icon name="ArrowRight" size={16} className="ml-2 group-hover:translate-x-1 monastery-transition" />
              </div>
            </Link>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 text-primary-foreground" fill="currentColor">
                    <path d="M12 2L2 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-10-5z"/>
                    <path d="M12 6L6 9v6c0 3.33 2.31 5.84 6 6.6 3.69-.76 6-3.27 6-6.6V9l-6-3z" fill="var(--color-background)"/>
                  </svg>
                </div>
                <div>
                  <div className="font-heading font-semibold text-lg text-card-foreground">Monastery360</div>
                  <div className="text-xs text-muted-foreground">Sacred Digital Preservation</div>
                </div>
              </div>
              <p className="text-muted-foreground mb-4 max-w-md">
                Preserving and sharing Sikkim's monastic heritage through mindful digital experiences and respectful cultural tourism.
              </p>
              <div className="text-sm text-muted-foreground">
                © {new Date()?.getFullYear()} Monastery360. All rights reserved.
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-card-foreground mb-4">Quick Links</h4>
              <div className="space-y-2">
                <Link to="/monastery-explorer" className="block text-sm text-muted-foreground hover:text-foreground monastery-transition">
                  Monastery Explorer
                </Link>
                <Link to="/virtual-sanctuary" className="block text-sm text-muted-foreground hover:text-foreground monastery-transition">
                  Virtual Sanctuary
                </Link>
                <Link to="/cultural-calendar" className="block text-sm text-muted-foreground hover:text-foreground monastery-transition">
                  Cultural Calendar
                </Link>
                <Link to="/wisdom-archive" className="block text-sm text-muted-foreground hover:text-foreground monastery-transition">
                  Wisdom Archive
                </Link>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-card-foreground mb-4">Support</h4>
              <div className="space-y-2">
                <div className="text-sm text-muted-foreground">Emergency: +91-3592-202033</div>
                <div className="text-sm text-muted-foreground">Tourism Helpline: 1363</div>
                <div className="text-sm text-muted-foreground">info@monastery360.com</div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PilgrimagePlanner;