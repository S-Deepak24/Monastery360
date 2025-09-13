import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const FeaturedCollections = ({ onViewCollection }) => {
  const collections = [
    {
      id: 1,
      title: "Ancient Manuscripts of Pemayangtse",
      description: "Rare 17th-century texts including the complete works of Lhatsun Chenpo and early Nyingma teachings preserved in pristine condition.",
      image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&h=600&fit=crop",
      itemCount: 127,
      languages: ['Tibetan', 'Sanskrit'],
      monastery: 'Pemayangtse Monastery',
      featured: true,
      lastUpdated: '2025-01-15'
    },
    {
      id: 2,
      title: "Oral Histories: Elder Monks\' Memories",
      description: "Precious recordings of senior monks sharing stories, teachings, and memories spanning over 60 years of monastic life in Sikkim.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop",
      itemCount: 89,
      languages: ['Sikkimese', 'Tibetan', 'Nepali'],
      monastery: 'Multiple Monasteries',
      featured: true,
      lastUpdated: '2025-01-10'
    },
    {
      id: 3,
      title: "Rumtek Monastery Archives",
      description: "Comprehensive collection from the seat of the Karmapa, including ritual texts, philosophical treatises, and historical documents.",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
      itemCount: 203,
      languages: ['Tibetan', 'English'],
      monastery: 'Rumtek Monastery',
      featured: true,
      lastUpdated: '2025-01-08'
    },
    {
      id: 4,
      title: "Living Traditions Documentation",
      description: "Contemporary practices, meditation techniques, and ritual procedures as practiced in modern Sikkimese monasteries.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
      itemCount: 156,
      languages: ['English', 'Sikkimese'],
      monastery: 'Various Monasteries',
      featured: false,
      lastUpdated: '2025-01-12'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-heading text-2xl font-semibold text-foreground mb-2">
            Featured Collections
          </h2>
          <p className="text-muted-foreground">
            Curated archives showcasing the depth and diversity of Sikkim's monastic heritage
          </p>
        </div>
        <Button variant="outline" iconName="Grid3X3" iconPosition="left">
          View All Collections
        </Button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {collections?.map((collection) => (
          <div
            key={collection?.id}
            className="bg-card border border-border rounded-lg monastery-shadow hover-elevation monastery-transition overflow-hidden"
          >
            <div className="relative h-48 overflow-hidden">
              <Image
                src={collection?.image}
                alt={collection?.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              {collection?.featured && (
                <div className="absolute top-3 left-3">
                  <div className="bg-accent text-accent-foreground px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                    <Icon name="Star" size={12} />
                    Featured
                  </div>
                </div>
              )}
              
              <div className="absolute bottom-3 left-3 right-3">
                <div className="flex items-center gap-2 text-white text-sm">
                  <Icon name="Archive" size={16} />
                  <span>{collection?.itemCount} items</span>
                  <span className="text-white/60">•</span>
                  <span>Updated {new Date(collection.lastUpdated)?.toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="mb-4">
                <h3 className="font-heading font-semibold text-lg text-card-foreground mb-2">
                  {collection?.title}
                </h3>
                <p className="text-muted-foreground text-sm line-clamp-3">
                  {collection?.description}
                </p>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Icon name="MapPin" size={14} />
                  <span>{collection?.monastery}</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <Icon name="Languages" size={14} className="text-muted-foreground" />
                  <div className="flex flex-wrap gap-1">
                    {collection?.languages?.map((language, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full"
                      >
                        {language}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <Button
                variant="default"
                fullWidth
                onClick={() => onViewCollection(collection)}
                iconName="ArrowRight"
                iconPosition="right"
              >
                Explore Collection
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedCollections;