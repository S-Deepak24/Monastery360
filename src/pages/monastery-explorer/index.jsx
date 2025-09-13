import React, { useState, useEffect } from 'react';

import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';
import Header from '../../components/ui/Header';
import MonasteryCard from './components/MonasteryCard';
import FilterPanel from './components/FilterPanel';
import FeaturedMonastery from './components/FeaturedMonastery';
import SearchBar from './components/SearchBar';
import MonasteryMap from './components/MonasteryMap';
import SpiritualQuiz from './components/SpiritualQuiz';

const MonasteryExplorer = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('relevance');
  const [viewMode, setViewMode] = useState('grid'); // grid, list, map
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isMapVisible, setIsMapVisible] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [selectedMonastery, setSelectedMonastery] = useState(null);
  const [filters, setFilters] = useState({
    tradition: '',
    difficulty: '',
    elevation: '',
    focus: [],
    amenities: [],
    openNow: false
  });

  // Mock monastery data
  const allMonasteries = [
    {
      id: 1,
      name: "Rumtek Monastery",
      location: "Gangtok, East Sikkim",
      tradition: "Kagyu",
      foundedYear: 1966,
      description: `The seat of the 16th Karmapa, Rumtek is one of the most significant Kagyu monasteries outside Tibet.\nHome to precious relics and the famous Golden Stupa containing the remains of the 16th Karmapa.`,
      image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=500&h=300&fit=crop",
      rating: 4.8,
      monkCount: 300,
      difficulty: "Easy",
      elevation: 1550,
      visitingHours: "6:00 AM - 6:00 PM",
      photographyAllowed: true,
      isOpen: true,
      features: ["Golden Stupa", "Monastery Museum", "Prayer Wheels", "Guest House", "Library"],
      specialFeatures: ["Seat of Karmapa", "Sacred Relics", "Traditional Architecture"],
      focus: ["meditation", "study", "pilgrimage"],
      amenities: ["accommodation", "photography", "guided_tours", "library"]
    },
    {
      id: 2,
      name: "Pemayangtse Monastery",
      location: "Pelling, West Sikkim",
      tradition: "Nyingma",
      foundedYear: 1705,
      description: `One of the oldest and most important Nyingma monasteries in Sikkim.\nFamous for its seven-tiered wooden sculpture depicting the heavenly palace of Guru Rinpoche.`,
      image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=500&h=300&fit=crop",
      rating: 4.7,
      monkCount: 108,
      difficulty: "Moderate",
      elevation: 2085,
      visitingHours: "7:00 AM - 5:00 PM",
      photographyAllowed: false,
      isOpen: true,
      features: ["Wooden Sculpture", "Ancient Murals", "Mountain Views", "Traditional Architecture"],
      specialFeatures: ["Nyingma Headquarters", "Seven-tiered Sculpture", "Ancient Manuscripts"],
      focus: ["architecture", "study", "festivals"],
      amenities: ["guided_tours", "library"]
    },
    {
      id: 3,
      name: "Dubdi Monastery",
      location: "Yuksom, West Sikkim",
      tradition: "Nyingma",
      foundedYear: 1701,
      description: `Sikkim's oldest monastery, also known as the Hermit\'s Cell.\nBuilt by Lhatsun Chempo, one of the three lamas who consecrated the first Chogyal of Sikkim.`,
      image: "https://images.unsplash.com/photo-1548013146-72479768bada?w=500&h=300&fit=crop",
      rating: 4.5,
      monkCount: 25,
      difficulty: "Difficult",
      elevation: 2100,
      visitingHours: "8:00 AM - 4:00 PM",
      photographyAllowed: true,
      isOpen: false,
      features: ["Historical Significance", "Meditation Caves", "Forest Setting", "Ancient Texts"],
      specialFeatures: ["Oldest Monastery", "Hermit's Cell", "Sacred Coronation Site"],
      focus: ["meditation", "pilgrimage", "architecture"],
      amenities: ["photography", "meditation_hall"]
    },
    {
      id: 4,
      name: "Tashiding Monastery",location: "Tashiding, West Sikkim",tradition: "Nyingma",
      foundedYear: 1717,
      description: `Sacred monastery built on a conical hill between Rathong and Rangeet rivers.\nFamous for the Bhumchu ceremony where holy water is distributed to devotees.`,
      image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=500&h=300&fit=crop",
      rating: 4.6,
      monkCount: 65,
      difficulty: "Moderate",elevation: 1465,visitingHours: "6:00 AM - 6:00 PM",
      photographyAllowed: true,
      isOpen: true,
      features: ["Sacred Chortens", "Holy Water Ceremony", "River Views", "Prayer Flags"],
      specialFeatures: ["Bhumchu Festival", "Sacred Geography", "Wish-fulfilling Chorten"],
      focus: ["festivals", "pilgrimage", "meditation"],
      amenities: ["photography", "guided_tours", "meditation_hall"]
    },
    {
      id: 5,
      name: "Enchey Monastery",location: "Gangtok, East Sikkim",tradition: "Nyingma",
      foundedYear: 1909,
      description: `Built on a site blessed by Lama Druptob Karpo, known for his flying powers.\nFamous for the Cham dance performed during the annual festival.`,
      image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=500&h=300&fit=crop",
      rating: 4.4,
      monkCount: 90,
      difficulty: "Easy",elevation: 1675,visitingHours: "5:00 AM - 7:00 PM",
      photographyAllowed: true,
      isOpen: true,
      features: ["Cham Dance", "City Views", "Traditional Masks", "Prayer Wheels"],
      specialFeatures: ["Flying Lama Legend", "Annual Festival", "Mask Dance"],
      focus: ["festivals", "culture", "meditation"],
      amenities: ["photography", "guided_tours", "accommodation"]
    },
    {
      id: 6,
      name: "Ralang Monastery",location: "Ravangla, South Sikkim",tradition: "Kagyu",
      foundedYear: 1768,
      description: `Built by the fourth Chogyal Tensung Namgyal in honor of his deceased son.\nKnown for its beautiful location and the annual Pang Lhabsol festival.`,
      image: "https://images.unsplash.com/photo-1548013146-72479768bada?w=500&h=300&fit=crop",
      rating: 4.3,
      monkCount: 40,
      difficulty: "Easy",elevation: 1200,visitingHours: "6:00 AM - 6:00 PM",
      photographyAllowed: true,
      isOpen: true,
      features: ["Royal Heritage", "Festival Grounds", "Mountain Views", "Ancient Statues"],
      specialFeatures: ["Royal Foundation", "Pang Lhabsol Festival", "Guardian Deity"],
      focus: ["festivals", "architecture", "culture"],
      amenities: ["photography", "guided_tours"]
    }
  ];

  // Featured monastery (rotates)
  const featuredMonastery = {
    id: 'featured',
    name: "Rumtek Monastery",
    location: "Gangtok, East Sikkim",
    tradition: "Kagyu",
    foundedYear: 1966,
    description: `The 'Dharma Chakra Centre' serves as the seat of the 16th Karmapa and stands as one of the most significant Kagyu monasteries outside Tibet. This architectural marvel houses precious relics, ancient manuscripts, and the famous Golden Stupa containing the remains of the 16th Karmapa. The monastery complex includes traditional Tibetan architecture with modern amenities, making it accessible to visitors while preserving its sacred atmosphere.`,
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&h=400&fit=crop",
    rating: 4.8,
    monkCount: 300,
    elevation: 1550,
    visitingHours: "6:00 AM - 6:00 PM",
    photographyAllowed: true,
    specialFeatures: ["Seat of the Karmapa", "Golden Stupa with Sacred Relics", "Traditional Tibetan Architecture", "Monastery Museum", "Active Meditation Center"]
  };

  // Filter monasteries based on current filters and search
  const filteredMonasteries = allMonasteries?.filter(monastery => {
    // Search filter
    if (searchQuery) {
      const query = searchQuery?.toLowerCase();
      const matchesSearch = 
        monastery?.name?.toLowerCase()?.includes(query) ||
        monastery?.location?.toLowerCase()?.includes(query) ||
        monastery?.tradition?.toLowerCase()?.includes(query) ||
        monastery?.description?.toLowerCase()?.includes(query);
      if (!matchesSearch) return false;
    }

    // Tradition filter
    if (filters?.tradition && monastery?.tradition !== filters?.tradition) return false;

    // Difficulty filter
    if (filters?.difficulty && monastery?.difficulty !== filters?.difficulty) return false;

    // Elevation filter
    if (filters?.elevation) {
      const elevation = monastery?.elevation;
      if (filters?.elevation === 'low' && elevation >= 2000) return false;
      if (filters?.elevation === 'medium' && (elevation < 2000 || elevation > 3500)) return false;
      if (filters?.elevation === 'high' && elevation <= 3500) return false;
    }

    // Focus filter
    if (filters?.focus?.length > 0) {
      const hasMatchingFocus = filters?.focus?.some(focus => monastery?.focus?.includes(focus));
      if (!hasMatchingFocus) return false;
    }

    // Amenities filter
    if (filters?.amenities?.length > 0) {
      const hasMatchingAmenity = filters?.amenities?.some(amenity => monastery?.amenities?.includes(amenity));
      if (!hasMatchingAmenity) return false;
    }

    // Open now filter
    if (filters?.openNow && !monastery?.isOpen) return false;

    return true;
  });

  // Sort monasteries
  const sortedMonasteries = [...filteredMonasteries]?.sort((a, b) => {
    switch (sortBy) {
      case 'rating':
        return b?.rating - a?.rating;
      case 'name':
        return a?.name?.localeCompare(b?.name);
      case 'elevation':
        return a?.elevation - b?.elevation;
      case 'founded':
        return a?.foundedYear - b?.foundedYear;
      default:
        return 0;
    }
  });

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleClearFilters = () => {
    setFilters({
      tradition: '',
      difficulty: '',
      elevation: '',
      focus: [],
      amenities: [],
      openNow: false
    });
    setSearchQuery('');
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleViewDetails = (monastery) => {
    // Navigate to monastery details or open modal
    console.log('View details for:', monastery?.name);
  };

  const handleAddToPlanner = (monastery) => {
    // Add to pilgrimage planner
    console.log('Added to planner:', monastery?.name);
  };

  const handleQuizStart = () => {
    setIsQuizOpen(true);
  };

  const handleQuizComplete = (recommendations) => {
    console.log('Quiz recommendations:', recommendations);
    // Could highlight recommended monasteries or filter to show only them
  };

  const sortOptions = [
    { value: 'relevance', label: 'Most Relevant' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'name', label: 'Name (A-Z)' },
    { value: 'elevation', label: 'Elevation (Low to High)' },
    { value: 'founded', label: 'Founded Year' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        {/* Hero Section with Featured Monastery */}
        <section className="py-12 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="font-heading font-bold text-4xl lg:text-5xl text-foreground mb-4">
                Discover Sacred Monasteries
              </h1>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Explore Sikkim's 200+ monasteries through an immersive journey of spiritual discovery. 
                Filter by tradition, accessibility, and spiritual focus to find your perfect pilgrimage destination.
              </p>
            </div>

            <FeaturedMonastery
              monastery={featuredMonastery}
              onExplore={handleViewDetails}
              onVirtualTour={(monastery) => console.log('Virtual tour:', monastery?.name)}
            />
          </div>
        </section>

        {/* Search and Filters Section */}
        <section className="py-8 px-6 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <SearchBar
              onSearch={handleSearch}
              onQuizStart={handleQuizStart}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />
          </div>
        </section>

        {/* Main Content */}
        <section className="py-8 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-4 gap-8">
              {/* Filters Sidebar */}
              <div className="lg:col-span-1">
                <FilterPanel
                  filters={filters}
                  onFilterChange={handleFilterChange}
                  onClearFilters={handleClearFilters}
                  isOpen={isFilterOpen}
                  onToggle={() => setIsFilterOpen(!isFilterOpen)}
                  monasteryCount={sortedMonasteries?.length}
                />
              </div>

              {/* Results Section */}
              <div className="lg:col-span-3">
                {/* Results Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
                  <div>
                    <h2 className="font-heading font-semibold text-xl text-foreground">
                      {sortedMonasteries?.length} Monasteries Found
                    </h2>
                    <p className="text-sm text-muted-foreground mt-1">
                      Discover sacred spaces across Sikkim's spiritual landscape
                    </p>
                  </div>
                  
                  <div className="flex items-center space-x-4 mt-4 sm:mt-0">
                    {/* Sort Dropdown */}
                    <Select
                      options={sortOptions}
                      value={sortBy}
                      onChange={setSortBy}
                      placeholder="Sort by"
                    />

                    {/* View Mode Toggle */}
                    <div className="flex items-center bg-muted rounded-lg p-1">
                      <button
                        onClick={() => setViewMode('grid')}
                        className={`p-2 rounded-md monastery-transition ${
                          viewMode === 'grid' ? 'bg-background text-foreground' : 'text-muted-foreground'
                        }`}
                      >
                        <Icon name="Grid3X3" size={16} />
                      </button>
                      <button
                        onClick={() => setViewMode('list')}
                        className={`p-2 rounded-md monastery-transition ${
                          viewMode === 'list' ? 'bg-background text-foreground' : 'text-muted-foreground'
                        }`}
                      >
                        <Icon name="List" size={16} />
                      </button>
                      <button
                        onClick={() => setIsMapVisible(true)}
                        className={`p-2 rounded-md monastery-transition ${
                          isMapVisible ? 'bg-background text-foreground' : 'text-muted-foreground'
                        }`}
                      >
                        <Icon name="Map" size={16} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Results Grid/List */}
                {sortedMonasteries?.length > 0 ? (
                  <div className={`${
                    viewMode === 'grid' ?'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6' :'space-y-4'
                  }`}>
                    {sortedMonasteries?.map((monastery) => (
                      <MonasteryCard
                        key={monastery?.id}
                        monastery={monastery}
                        onViewDetails={handleViewDetails}
                        onAddToPlanner={handleAddToPlanner}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
                    <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                      No monasteries found
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      Try adjusting your filters or search terms to discover more sacred spaces.
                    </p>
                    <Button
                      variant="outline"
                      onClick={handleClearFilters}
                      iconName="RotateCcw"
                      iconPosition="left"
                    >
                      Clear All Filters
                    </Button>
                  </div>
                )}

                {/* Load More Button */}
                {sortedMonasteries?.length > 0 && (
                  <div className="text-center mt-8">
                    <Button
                      variant="outline"
                      iconName="ChevronDown"
                      iconPosition="right"
                    >
                      Load More Monasteries
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Quick Stats Section */}
        <section className="py-12 px-6 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon name="Mountain" size={24} className="text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-2xl text-foreground">200+</h3>
                <p className="text-sm text-muted-foreground">Sacred Monasteries</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon name="Users" size={24} className="text-accent" />
                </div>
                <h3 className="font-heading font-semibold text-2xl text-foreground">2000+</h3>
                <p className="text-sm text-muted-foreground">Resident Monks</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon name="Calendar" size={24} className="text-secondary" />
                </div>
                <h3 className="font-heading font-semibold text-2xl text-foreground">300+</h3>
                <p className="text-sm text-muted-foreground">Years of History</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon name="Heart" size={24} className="text-success" />
                </div>
                <h3 className="font-heading font-semibold text-2xl text-foreground">4</h3>
                <p className="text-sm text-muted-foreground">Buddhist Traditions</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      {/* Map Component */}
      <MonasteryMap
        monasteries={sortedMonasteries}
        selectedMonastery={selectedMonastery}
        onMonasterySelect={setSelectedMonastery}
        isVisible={isMapVisible}
        onToggle={() => setIsMapVisible(!isMapVisible)}
      />
      {/* Spiritual Quiz Modal */}
      <SpiritualQuiz
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        onComplete={handleQuizComplete}
      />
    </div>
  );
};

export default MonasteryExplorer;