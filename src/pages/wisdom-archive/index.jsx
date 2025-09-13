import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import SearchFilters from './components/SearchFilters';
import ArchiveCard from './components/ArchiveCard';
import FeaturedCollections from './components/FeaturedCollections';
import PreservationTracker from './components/PreservationTracker';
import InteractiveTimeline from './components/InteractiveTimeline';
import CommunityContributions from './components/CommunityContributions';

const WisdomArchive = () => {
  const [activeSection, setActiveSection] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    category: 'all',
    monastery: 'all',
    language: 'all',
    timePeriod: 'all'
  });
  const [archiveItems, setArchiveItems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Mock archive data
  const mockArchiveData = [
    {
      id: 1,
      title: "The Complete Works of Lhatsun Chenpo",
      description: "Rare 17th-century manuscript collection including foundational Nyingma teachings and meditation instructions preserved in pristine condition.",
      type: "manuscript",
      language: "tibetan",
      monastery: "Pemayangtse Monastery",
      period: "17th Century",
      author: "Lhatsun Chenpo",
      thumbnail: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=300&fit=crop",
      views: 1247,
      tags: ["nyingma", "meditation", "teachings", "historical"],
      downloadable: true,
      preservationStatus: "excellent"
    },
    {
      id: 2,
      title: "Elder Monk Tenzin's Life Stories",
      description: "Audio recordings of 85-year-old monk sharing 60 years of monastery life, including rare insights into traditional practices and cultural changes.",
      type: "audio",
      language: "sikkimese",
      monastery: "Rumtek Monastery",
      period: "20th Century",
      author: "Monk Tenzin Norbu",
      thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
      views: 892,
      tags: ["oral-history", "monastery-life", "traditions", "personal-accounts"],
      downloadable: false,
      preservationStatus: "good"
    },
    {
      id: 3,
      title: "Tashiding Sacred Architecture Documentation",
      description: "Comprehensive 3D documentation and traditional construction techniques of one of Sikkim's most sacred monasteries.",
      type: "document",
      language: "english",
      monastery: "Tashiding Monastery",
      period: "21st Century",
      author: "Dr. Karma Wangchuk",
      thumbnail: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
      views: 634,
      tags: ["architecture", "3d-documentation", "construction", "sacred-geometry"],
      downloadable: true,
      preservationStatus: "excellent"
    },
    {
      id: 4,
      title: "Ancient Sanskrit Sutras Collection",
      description: "Digitized collection of Sanskrit Buddhist sutras with AI-powered translations and scholarly annotations from multiple monastery libraries.",
      type: "manuscript",
      language: "sanskrit",
      monastery: "Multiple Monasteries",
      period: "8th-12th Century",
      author: "Various Masters",
      thumbnail: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop",
      views: 1456,
      tags: ["sanskrit", "sutras", "translations", "scholarly"],
      downloadable: true,
      preservationStatus: "fair"
    },
    {
      id: 5,
      title: "Festival Rituals and Ceremonies",
      description: "Video documentation of traditional monastery festivals, including Losar celebrations, masked dances, and seasonal ceremonies.",
      type: "video",
      language: "sikkimese",
      monastery: "Enchey Monastery",
      period: "21st Century",
      author: "Cultural Documentation Team",
      thumbnail: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
      views: 2103,
      tags: ["festivals", "rituals", "ceremonies", "cultural-practices"],
      downloadable: false,
      preservationStatus: "excellent"
    },
    {
      id: 6,
      title: "Meditation Techniques and Practices",
      description: "Comprehensive guide to traditional Sikkimese meditation practices, including breathing techniques, visualization methods, and philosophical foundations.",
      type: "document",
      language: "english",
      monastery: "Dubdi Monastery",
      period: "Traditional",
      author: "Lama Sonam Gyatso",
      thumbnail: "https://images.unsplash.com/photo-1545389336-cf090694435e?w=400&h=300&fit=crop",
      views: 987,
      tags: ["meditation", "practices", "philosophy", "spiritual-guidance"],
      downloadable: true,
      preservationStatus: "good"
    }
  ];

  useEffect(() => {
    setArchiveItems(mockArchiveData);
  }, []);

  const handleSearch = (query) => {
    setSearchQuery(query);
    setIsLoading(true);
    
    // Simulate search delay
    setTimeout(() => {
      let filtered = mockArchiveData?.filter(item =>
        item?.title?.toLowerCase()?.includes(query?.toLowerCase()) ||
        item?.description?.toLowerCase()?.includes(query?.toLowerCase()) ||
        item?.tags?.some(tag => tag?.toLowerCase()?.includes(query?.toLowerCase()))
      );
      setArchiveItems(filtered);
      setIsLoading(false);
    }, 500);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setIsLoading(true);
    
    // Simulate filter delay
    setTimeout(() => {
      let filtered = mockArchiveData;
      
      if (newFilters?.category !== 'all') {
        const categoryMap = {
          'manuscripts': 'manuscript',
          'oral-history': 'audio',
          'teachings': 'document',
          'rituals': 'video',
          'architecture': 'document',
          'philosophy': 'document'
        };
        filtered = filtered?.filter(item => item?.type === categoryMap?.[newFilters?.category]);
      }
      
      if (newFilters?.monastery !== 'all') {
        filtered = filtered?.filter(item => 
          item?.monastery?.toLowerCase()?.includes(newFilters?.monastery?.toLowerCase())
        );
      }
      
      if (newFilters?.language !== 'all') {
        filtered = filtered?.filter(item => item?.language === newFilters?.language);
      }
      
      if (newFilters?.timePeriod !== 'all') {
        // Simple period matching - in real app would be more sophisticated
        filtered = filtered?.filter(item => 
          item?.period?.toLowerCase()?.includes(newFilters?.timePeriod?.split('-')?.[0])
        );
      }
      
      setArchiveItems(filtered);
      setIsLoading(false);
    }, 500);
  };

  const handleViewItem = (item) => {
    console.log('Viewing item:', item);
    // In real app, would navigate to detailed view
  };

  const handleDownloadItem = (item) => {
    console.log('Downloading item:', item);
    // In real app, would handle download
  };

  const handleViewCollection = (collection) => {
    console.log('Viewing collection:', collection);
    // In real app, would navigate to collection view
  };

  const navigationSections = [
    { id: 'overview', label: 'Archive Overview', icon: 'Archive' },
    { id: 'collections', label: 'Featured Collections', icon: 'FolderOpen' },
    { id: 'timeline', label: 'Historical Timeline', icon: 'Clock' },
    { id: 'preservation', label: 'Preservation Projects', icon: 'Shield' },
    { id: 'community', label: 'Community Stories', icon: 'Users' }
  ];

  return (
    <>
      <Helmet>
        <title>Wisdom Archive - Monastery360 | Digital Preservation of Sikkim's Monastic Heritage</title>
        <meta name="description" content="Explore Monastery360's comprehensive digital archive preserving Sikkim's monastic heritage through manuscripts, oral histories, and cultural documentation." />
        <meta name="keywords" content="Buddhist manuscripts, Sikkim monasteries, digital preservation, oral history, cultural heritage, Tibetan Buddhism" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-16">
          {/* Hero Section */}
          <section className="relative bg-gradient-to-br from-primary/10 via-background to-accent/5 py-16">
            <div className="max-w-7xl mx-auto px-6">
              <div className="text-center max-w-4xl mx-auto">
                <div className="flex items-center justify-center gap-3 mb-6">
                  <div className="bg-primary/20 p-3 rounded-full">
                    <Icon name="Archive" size={32} className="text-primary" />
                  </div>
                  <h1 className="font-heading text-4xl lg:text-5xl font-bold text-foreground">
                    Wisdom Archive
                  </h1>
                </div>
                
                <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                  A living digital repository preserving Sikkim's monastic heritage for future generations. 
                  Explore ancient manuscripts, oral histories, and cultural treasures from across the Himalayan kingdom.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
                  <div className="text-center">
                    <div className="text-3xl font-heading font-bold text-primary mb-1">1,247</div>
                    <div className="text-sm text-muted-foreground">Digital Artifacts</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-heading font-bold text-primary mb-1">23</div>
                    <div className="text-sm text-muted-foreground">Monasteries</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-heading font-bold text-primary mb-1">8</div>
                    <div className="text-sm text-muted-foreground">Languages</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-heading font-bold text-primary mb-1">1,200+</div>
                    <div className="text-sm text-muted-foreground">Years of History</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Navigation */}
          <section className="bg-card border-b border-border sticky top-16 z-40">
            <div className="max-w-7xl mx-auto px-6">
              <nav className="flex overflow-x-auto py-4 space-x-8">
                {navigationSections?.map((section) => (
                  <button
                    key={section?.id}
                    onClick={() => setActiveSection(section?.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg monastery-transition whitespace-nowrap ${
                      activeSection === section?.id
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }`}
                  >
                    <Icon name={section?.icon} size={18} />
                    <span className="font-medium">{section?.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </section>

          {/* Content Sections */}
          <div className="max-w-7xl mx-auto px-6 py-12">
            {activeSection === 'overview' && (
              <div className="space-y-12">
                {/* Search and Filters */}
                <SearchFilters
                  onSearch={handleSearch}
                  onFilterChange={handleFilterChange}
                  filters={filters}
                />

                {/* Archive Grid */}
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-heading text-2xl font-semibold text-foreground">
                      Archive Collection
                      {searchQuery && (
                        <span className="text-lg text-muted-foreground ml-2">
                          - Results for "{searchQuery}"
                        </span>
                      )}
                    </h2>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Icon name="Filter" size={16} />
                      <span>{archiveItems?.length} items found</span>
                    </div>
                  </div>

                  {isLoading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {[...Array(6)]?.map((_, index) => (
                        <div key={index} className="bg-card border border-border rounded-lg p-6 animate-pulse">
                          <div className="h-48 bg-muted rounded-lg mb-4" />
                          <div className="h-4 bg-muted rounded mb-2" />
                          <div className="h-3 bg-muted rounded w-3/4" />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {archiveItems?.map((item) => (
                        <ArchiveCard
                          key={item?.id}
                          item={item}
                          onView={handleViewItem}
                          onDownload={handleDownloadItem}
                        />
                      ))}
                    </div>
                  )}

                  {!isLoading && archiveItems?.length === 0 && (
                    <div className="text-center py-12">
                      <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
                      <h3 className="font-heading text-xl font-semibold text-foreground mb-2">
                        No items found
                      </h3>
                      <p className="text-muted-foreground mb-4">
                        Try adjusting your search terms or filters to find what you're looking for.
                      </p>
                      <Button
                        variant="outline"
                        onClick={() => {
                          setSearchQuery('');
                          setFilters({ category: 'all', monastery: 'all', language: 'all', timePeriod: 'all' });
                          setArchiveItems(mockArchiveData);
                        }}
                      >
                        Clear All Filters
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeSection === 'collections' && (
              <FeaturedCollections onViewCollection={handleViewCollection} />
            )}

            {activeSection === 'timeline' && (
              <InteractiveTimeline />
            )}

            {activeSection === 'preservation' && (
              <PreservationTracker />
            )}

            {activeSection === 'community' && (
              <CommunityContributions />
            )}
          </div>

          {/* Call to Action */}
          <section className="bg-gradient-to-r from-primary/10 to-accent/10 py-16">
            <div className="max-w-4xl mx-auto px-6 text-center">
              <h2 className="font-heading text-3xl font-bold text-foreground mb-4">
                Help Preserve Sacred Heritage
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Join our mission to digitally preserve and share Sikkim's monastic wisdom with the world. 
                Every contribution helps safeguard these treasures for future generations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="default" size="lg" iconName="Heart" iconPosition="left">
                  Support Preservation
                </Button>
                <Button variant="outline" size="lg" iconName="Upload" iconPosition="left">
                  Contribute Content
                </Button>
                <Button variant="ghost" size="lg" iconName="Users" iconPosition="left">
                  Join Community
                </Button>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="bg-card border-t border-border py-8">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="flex items-center gap-3 mb-4 md:mb-0">
                <div className="bg-primary/20 p-2 rounded-lg">
                  <Icon name="Archive" size={24} className="text-primary" />
                </div>
                <div>
                  <div className="font-heading font-semibold text-foreground">Wisdom Archive</div>
                  <div className="text-sm text-muted-foreground">Preserving Sacred Heritage</div>
                </div>
              </div>
              <div className="text-sm text-muted-foreground">
                © {new Date()?.getFullYear()} Monastery360. Preserving wisdom for future generations.
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default WisdomArchive;