import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Image from '../../components/AppImage';
import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import VirtualTourViewer from './components/VirtualTourViewer';
import MonasteryCard from './components/MonasteryCard';
import LiveStreamCard from './components/LiveStreamCard';
import MeditationSession from './components/MeditationSession';
import FilterPanel from './components/FilterPanel';
import SearchBar from './components/SearchBar';

const VirtualSanctuary = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedMonastery, setSelectedMonastery] = useState(null);
  const [selectedStream, setSelectedStream] = useState(null);
  const [selectedMeditation, setSelectedMeditation] = useState(null);
  const [filters, setFilters] = useState({});
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid');

  const tabs = [
    { id: 'all', name: 'All Experiences', icon: 'Grid3x3', count: 28 },
    { id: 'tours', name: 'Virtual Tours', icon: 'Eye', count: 12 },
    { id: 'live', name: 'Live Streams', icon: 'Radio', count: 3 },
    { id: 'meditation', name: 'Meditation', icon: 'Heart', count: 8 },
    { id: 'ceremonies', name: 'Ceremonies', icon: 'Sparkles', count: 5 }
  ];

  const monasteries = [
    {
      id: 1,
      name: 'Rumtek Monastery',
      location: 'East Sikkim',
      image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&h=600&fit=crop',
      description: `Experience the grandeur of Sikkim's largest monastery with its golden stupa and intricate murals. Explore the main shrine room where ancient thangka paintings tell stories of Buddhist wisdom.`,
      duration: '25-30 min',rating: 4.9,visitors: '12.5k',lastUpdated: '2 days ago',
      isLive: true,
      hasGuided: true,
      features: [
        { name: '360° Views', icon: 'RotateCw' },
        { name: 'Audio Guide', icon: 'Headphones' },
        { name: 'Interactive', icon: 'MousePointer' },
        { name: 'VR Ready', icon: 'Glasses' },
        { name: 'Multilingual', icon: 'Globe' }
      ]
    },
    {
      id: 2,
      name: 'Pemayangtse Monastery',location: 'West Sikkim',image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop',description: `Discover the perfect monastery with its famous three-story wooden sculpture representing Guru Rinpoche's celestial paradise. Marvel at the architectural precision and spiritual symbolism.`,
      duration: '20-25 min',
      rating: 4.8,
      visitors: '8.3k',
      lastUpdated: '1 week ago',
      isLive: false,
      hasGuided: true,
      features: [
        { name: '360° Views', icon: 'RotateCw' },
        { name: 'Audio Guide', icon: 'Headphones' },
        { name: 'Interactive', icon: 'MousePointer' },
        { name: 'History', icon: 'Clock' }
      ]
    },
    {
      id: 3,
      name: 'Enchey Monastery',
      location: 'Gangtok',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
      description: `Join the morning prayers at this serene monastery overlooking Gangtok. Experience the peaceful atmosphere and traditional Buddhist rituals in their authentic setting.`,
      duration: '15-20 min',
      rating: 4.7,
      visitors: '6.1k',
      lastUpdated: '3 days ago',
      isLive: false,
      hasGuided: true,
      features: [
        { name: '360° Views', icon: 'RotateCw' },
        { name: 'Morning Prayers', icon: 'Sun' },
        { name: 'Interactive', icon: 'MousePointer' }
      ]
    },
    {
      id: 4,
      name: 'Tashiding Monastery',
      location: 'West Sikkim',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
      description: `Visit the sacred monastery where three rivers meet. Experience evening ceremonies and witness the spiritual significance of this holy confluence.`,
      duration: '18-22 min',
      rating: 4.6,
      visitors: '4.8k',
      lastUpdated: '5 days ago',
      isLive: true,
      hasGuided: false,
      features: [
        { name: '360° Views', icon: 'RotateCw' },
        { name: 'Evening Ceremony', icon: 'Moon' },
        { name: 'Sacred Site', icon: 'Star' }
      ]
    }
  ];

  const liveStreams = [
    {
      id: 1,
      title: 'Morning Prayer Ceremony',
      monastery: 'Rumtek Monastery',
      thumbnail: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&h=600&fit=crop',
      description: 'Join the monks for their daily morning prayers and chanting session.',
      viewers: 234,
      startTime: '30 min ago',
      timeRemaining: 45,
      language: 'Tibetan/English',
      tags: ['Prayer', 'Chanting', 'Morning Ritual']
    },
    {
      id: 2,
      title: 'Butter Lamp Ceremony',
      monastery: 'Pemayangtse Monastery',
      thumbnail: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop',
      description: 'Sacred butter lamp lighting ceremony for peace and prosperity.',
      viewers: 156,
      startTime: '15 min ago',
      timeRemaining: 30,
      language: 'Nepali/English',
      tags: ['Ceremony', 'Butter Lamps', 'Blessing']
    },
    {
      id: 3,
      title: 'Evening Meditation',
      monastery: 'Enchey Monastery',
      thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
      description: 'Peaceful evening meditation session with mountain views.',
      viewers: 89,
      startTime: '5 min ago',
      timeRemaining: 60,
      language: 'English',
      tags: ['Meditation', 'Evening', 'Peaceful']
    }
  ];

  const meditationSessions = [
    {
      id: 1,
      title: 'Mindfulness Meditation',
      guide: 'Lama Tenzin',
      duration: 15,
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
      description: `A gentle introduction to mindfulness meditation, perfect for beginners. Learn to observe your thoughts without judgment and cultivate inner peace through ancient Buddhist techniques.`,
      benefits: [
        'Reduces stress and anxiety',
        'Improves focus and concentration',
        'Enhances emotional well-being',
        'Develops self-awareness'
      ]
    },
    {
      id: 2,
      title: 'Loving-Kindness Meditation',
      guide: 'Ani Pema',
      duration: 20,
      image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&h=600&fit=crop',
      description: `Cultivate compassion and loving-kindness towards yourself and others. This traditional Buddhist practice helps develop unconditional love and reduces negative emotions.`,
      benefits: [
        'Increases compassion',
        'Reduces negative emotions',
        'Improves relationships',
        'Enhances empathy'
      ]
    },
    {
      id: 3,
      title: 'Walking Meditation',
      guide: 'Geshe Lobsang',
      duration: 25,
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
      description: `Experience meditation in motion through the sacred grounds of Tashiding. Learn to maintain mindfulness while walking and connect with nature's rhythm.`,
      benefits: [
        'Combines movement with mindfulness','Connects with nature','Improves body awareness','Suitable for active practitioners'
      ]
    }
  ];

  const handleStartTour = (monastery) => {
    setSelectedMonastery(monastery);
  };

  const handleJoinStream = (stream) => {
    setSelectedStream(stream);
  };

  const handleStartMeditation = (session) => {
    setSelectedMeditation(session);
  };

  const handleFilterChange = (categoryId, values) => {
    setFilters(prev => ({
      ...prev,
      [categoryId]: values
    }));
  };

  const handleClearFilters = () => {
    setFilters({});
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleSuggestionSelect = (suggestion) => {
    setSearchQuery(suggestion?.text);
  };

  const getFilteredContent = () => {
    let content = [];
    
    if (activeTab === 'all' || activeTab === 'tours') {
      content = [...content, ...monasteries?.map(m => ({ ...m, type: 'monastery' }))];
    }
    if (activeTab === 'all' || activeTab === 'live') {
      content = [...content, ...liveStreams?.map(s => ({ ...s, type: 'stream' }))];
    }
    if (activeTab === 'all' || activeTab === 'meditation') {
      content = [...content, ...meditationSessions?.map(m => ({ ...m, type: 'meditation' }))];
    }

    // Apply search filter
    if (searchQuery) {
      content = content?.filter(item => 
        item?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        item?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        item?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase())
      );
    }

    return content;
  };

  const filteredContent = getFilteredContent();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative py-16 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
          <div className="absolute inset-0 overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1920&h=1080&fit=crop"
              alt="Virtual Sanctuary"
              className="w-full h-full object-cover opacity-10"
            />
          </div>
          
          <div className="relative max-w-7xl mx-auto px-6">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                Virtual Sanctuary
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
                Transcend physical boundaries and embark on immersive spiritual journeys through Sikkim's most sacred spaces. Experience the profound tranquility of ancient monasteries from anywhere in the world.
              </p>
              
              {/* Search Bar */}
              <div className="mb-8">
                <SearchBar 
                  onSearch={handleSearch}
                  onSuggestionSelect={handleSuggestionSelect}
                />
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">28</div>
                  <div className="text-sm text-muted-foreground">Experiences</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">12</div>
                  <div className="text-sm text-muted-foreground">Monasteries</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">3</div>
                  <div className="text-sm text-muted-foreground">Live Now</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">50k+</div>
                  <div className="text-sm text-muted-foreground">Visitors</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation Tabs */}
        <section className="sticky top-16 z-40 bg-background/95 backdrop-blur-sm border-b border-border">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center justify-between py-4">
              <div className="flex space-x-1 overflow-x-auto">
                {tabs?.map((tab) => (
                  <button
                    key={tab?.id}
                    onClick={() => setActiveTab(tab?.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg monastery-transition whitespace-nowrap ${
                      activeTab === tab?.id
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }`}
                  >
                    <Icon name={tab?.icon} size={16} />
                    <span className="font-medium">{tab?.name}</span>
                    <span className="bg-background/20 text-xs px-2 py-0.5 rounded-full">
                      {tab?.count}
                    </span>
                  </button>
                ))}
              </div>

              <div className="flex items-center space-x-2">
                <div className="flex bg-muted rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-md monastery-transition ${
                      viewMode === 'grid' ? 'bg-background text-foreground' : 'text-muted-foreground'
                    }`}
                  >
                    <Icon name="Grid3x3" size={16} />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-md monastery-transition ${
                      viewMode === 'list' ? 'bg-background text-foreground' : 'text-muted-foreground'
                    }`}
                  >
                    <Icon name="List" size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Filters Sidebar */}
              <div className="lg:w-80 flex-shrink-0">
                <FilterPanel
                  filters={filters}
                  onFilterChange={handleFilterChange}
                  onClearAll={handleClearFilters}
                  isOpen={isFilterOpen}
                  onToggle={() => setIsFilterOpen(!isFilterOpen)}
                />
              </div>

              {/* Content Grid */}
              <div className="flex-1">
                {/* Results Header */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="font-heading text-2xl font-semibold text-foreground">
                      {searchQuery ? `Search Results for "${searchQuery}"` : 'Sacred Experiences'}
                    </h2>
                    <p className="text-muted-foreground mt-1">
                      {filteredContent?.length} experience{filteredContent?.length !== 1 ? 's' : ''} available
                    </p>
                  </div>
                </div>

                {/* Content Grid */}
                {filteredContent?.length > 0 ? (
                  <div className={`grid gap-6 ${
                    viewMode === 'grid' ?'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' :'grid-cols-1'
                  }`}>
                    {filteredContent?.map((item) => {
                      if (item?.type === 'monastery') {
                        return (
                          <MonasteryCard
                            key={`monastery-${item?.id}`}
                            monastery={item}
                            onStartTour={handleStartTour}
                            featured={item?.id === 1}
                          />
                        );
                      } else if (item?.type === 'stream') {
                        return (
                          <LiveStreamCard
                            key={`stream-${item?.id}`}
                            stream={item}
                            onJoin={handleJoinStream}
                          />
                        );
                      } else if (item?.type === 'meditation') {
                        return (
                          <div
                            key={`meditation-${item?.id}`}
                            className="bg-card rounded-lg overflow-hidden monastery-shadow hover-elevation monastery-transition cursor-pointer"
                            onClick={() => handleStartMeditation(item)}
                          >
                            <div className="aspect-video overflow-hidden">
                              <Image
                                src={item?.image}
                                alt={item?.title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="p-4">
                              <h3 className="font-heading text-lg font-semibold text-card-foreground mb-2">
                                {item?.title}
                              </h3>
                              <p className="text-sm text-muted-foreground mb-3">
                                Guided by {item?.guide} • {item?.duration} minutes
                              </p>
                              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                                {item?.description}
                              </p>
                              <Button
                                variant="default"
                                iconName="Play"
                                iconPosition="left"
                                className="w-full"
                              >
                                Start Meditation
                              </Button>
                            </div>
                          </div>
                        );
                      }
                      return null;
                    })}
                  </div>
                ) : (
                  <div className="text-center py-16">
                    <Icon name="Search" size={48} className="mx-auto text-muted-foreground mb-4" />
                    <h3 className="font-heading text-xl font-semibold text-foreground mb-2">
                      No experiences found
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      Try adjusting your search or filters to find what you're looking for.
                    </p>
                    <Button variant="outline" onClick={handleClearFilters}>
                      Clear All Filters
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-gradient-to-r from-primary/10 to-secondary/10">
          <div className="max-w-4xl mx-auto text-center px-6">
            <h2 className="font-heading text-3xl font-bold text-foreground mb-4">
              Ready to Begin Your Sacred Journey?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Explore our complete collection of monastery experiences and plan your spiritual adventure.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/monastery-explorer">
                <Button variant="default" iconName="Mountain" iconPosition="left">
                  Explore All Monasteries
                </Button>
              </Link>
              <Link to="/pilgrimage-planner">
                <Button variant="outline" iconName="MapPin" iconPosition="left">
                  Plan Your Pilgrimage
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      {/* Modals */}
      {selectedMonastery && (
        <VirtualTourViewer
          monastery={selectedMonastery}
          onClose={() => setSelectedMonastery(null)}
        />
      )}
      {selectedMeditation && (
        <MeditationSession
          session={selectedMeditation}
          onStart={handleStartMeditation}
          onClose={() => setSelectedMeditation(null)}
        />
      )}
    </div>
  );
};

export default VirtualSanctuary;