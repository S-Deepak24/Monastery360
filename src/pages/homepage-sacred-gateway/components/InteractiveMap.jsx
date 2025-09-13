import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const InteractiveMap = () => {
  const [selectedMonastery, setSelectedMonastery] = useState(null);

  const monasteries = [
    {
      id: 1,
      name: "Rumtek Monastery",
      location: "East Sikkim",
      coordinates: { lat: 27.3389, lng: 88.5583 },
      status: "Open",
      nextCeremony: "Evening Prayers - 6:00 PM",
      visitors: "15-20 daily",
      description: "The seat of the 17th Karmapa, featuring golden stupas and intricate murals.",
      facilities: ["Meditation Hall", "Library", "Guest House", "Museum"]
    },
    {
      id: 2,
      name: "Pemayangtse Monastery",
      location: "West Sikkim",
      coordinates: { lat: 27.2046, lng: 88.2119 },
      status: "Open",
      nextCeremony: "Morning Chanting - 5:30 AM",
      visitors: "10-15 daily",
      description: "One of Sikkim\'s oldest monasteries with a seven-tiered wooden sculpture.",
      facilities: ["Prayer Hall", "Ancient Sculptures", "Viewpoint", "Meditation Garden"]
    },
    {
      id: 3,
      name: "Enchey Monastery",
      location: "Gangtok",
      coordinates: { lat: 27.3314, lng: 88.6138 },
      status: "Open",
      nextCeremony: "Afternoon Meditation - 3:00 PM",
      visitors: "25-30 daily",
      description: "The Solitary Temple offering panoramic views of Gangtok and Kanchenjunga.",
      facilities: ["Main Temple", "Meditation Center", "Cultural Museum", "Gift Shop"]
    },
    {
      id: 4,
      name: "Tashiding Monastery",
      location: "West Sikkim",
      coordinates: { lat: 27.2833, lng: 88.2667 },
      status: "Limited Access",
      nextCeremony: "Bumchu Festival - Feb 2025",
      visitors: "5-10 daily",
      description: "Sacred heart of Sikkim, believed to cleanse sins with a single visit.",
      facilities: ["Sacred Stupa", "Holy Spring", "Pilgrimage Path", "Retreat Cells"]
    },
    {
      id: 5,
      name: "Dubdi Monastery",
      location: "West Sikkim",
      coordinates: { lat: 27.2917, lng: 88.2583 },
      status: "Open",
      nextCeremony: "Weekly Prayers - Saturdays",
      visitors: "8-12 daily",
      description: "Sikkim's first monastery, also known as Yuksom Monastery.",
      facilities: ["Historic Temple", "Ancient Texts", "Meditation Cave", "Nature Trail"]
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Icon name="Map" size={32} className="text-primary" />
            <h2 className="font-heading text-4xl font-bold text-foreground">
              Sacred Geography of Sikkim
            </h2>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover the spiritual landscape of Sikkim through our interactive monastery map. 
            Each location offers unique experiences and real-time availability for mindful visits.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Map Container */}
          <div className="lg:col-span-2">
            <div className="bg-card rounded-xl overflow-hidden monastery-shadow">
              <div className="h-96 lg:h-[500px] relative bg-gradient-to-br from-primary/10 to-secondary/10">
                {/* Google Maps Iframe */}
                <iframe
                  width="100%"
                  height="100%"
                  loading="lazy"
                  title="Sikkim Monasteries Map"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps?q=27.3389,88.5583&z=10&output=embed"
                  className="w-full h-full"
                />
                
                {/* Monastery Markers Overlay */}
                <div className="absolute inset-0 pointer-events-none">
                  {monasteries?.map((monastery, index) => (
                    <div
                      key={monastery?.id}
                      className={`absolute transform -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer ${
                        index === 0 ? 'top-1/3 left-2/3' :
                        index === 1 ? 'top-2/3 left-1/4' :
                        index === 2 ? 'top-1/4 left-3/4' :
                        index === 3 ? 'top-3/4 left-1/3': 'top-1/2 left-1/2'
                      }`}
                      onClick={() => setSelectedMonastery(monastery)}
                    >
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center monastery-transition hover-elevation ${
                        monastery?.status === 'Open' ? 'bg-success' : 'bg-warning'
                      }`}>
                        <Icon name="Mountain" size={16} className="text-white" />
                      </div>
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1">
                        <div className="bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                          {monastery?.name}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Map Legend */}
              <div className="p-4 bg-muted/50 border-t border-border">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-success rounded-full"></div>
                      <span className="text-sm text-muted-foreground">Open for Visits</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-warning rounded-full"></div>
                      <span className="text-sm text-muted-foreground">Limited Access</span>
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Click markers for details
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Monastery Details Panel */}
          <div className="space-y-6">
            {selectedMonastery ? (
              <div className="bg-card rounded-xl p-6 monastery-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-heading text-xl font-semibold text-card-foreground">
                      {selectedMonastery?.name}
                    </h3>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground mt-1">
                      <Icon name="MapPin" size={14} />
                      <span>{selectedMonastery?.location}</span>
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                    selectedMonastery?.status === 'Open' ?'bg-success/10 text-success' :'bg-warning/10 text-warning'
                  }`}>
                    {selectedMonastery?.status}
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-4">
                  {selectedMonastery?.description}
                </p>

                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Icon name="Clock" size={16} className="text-primary" />
                    <div>
                      <div className="text-sm font-medium text-card-foreground">Next Ceremony</div>
                      <div className="text-xs text-muted-foreground">{selectedMonastery?.nextCeremony}</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Icon name="Users" size={16} className="text-primary" />
                    <div>
                      <div className="text-sm font-medium text-card-foreground">Daily Visitors</div>
                      <div className="text-xs text-muted-foreground">{selectedMonastery?.visitors}</div>
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="text-sm font-medium text-card-foreground mb-2">Facilities</div>
                  <div className="flex flex-wrap gap-2">
                    {selectedMonastery?.facilities?.map((facility, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md"
                      >
                        {facility}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-3 mt-6">
                  <Button 
                    variant="default" 
                    className="flex-1"
                    iconName="Calendar"
                    iconPosition="left"
                  >
                    Book Visit
                  </Button>
                  <Button 
                    variant="outline" 
                    iconName="Eye"
                    iconPosition="left"
                  >
                    Virtual Tour
                  </Button>
                </div>
              </div>
            ) : (
              <div className="bg-card rounded-xl p-6 monastery-shadow text-center">
                <Icon name="MousePointer" size={48} className="text-muted-foreground mx-auto mb-4" />
                <h3 className="font-heading text-lg font-semibold text-card-foreground mb-2">
                  Explore Sacred Locations
                </h3>
                <p className="text-sm text-muted-foreground">
                  Click on any monastery marker on the map to discover its unique spiritual offerings, 
                  current ceremonies, and visitor information.
                </p>
              </div>
            )}

            {/* Quick Stats */}
            <div className="bg-card rounded-xl p-6 monastery-shadow">
              <h4 className="font-heading text-lg font-semibold text-card-foreground mb-4">
                Live Monastery Status
              </h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Currently Open</span>
                  <span className="text-sm font-medium text-success">4 Monasteries</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Today's Ceremonies</span>
                  <span className="text-sm font-medium text-primary">6 Sessions</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Active Visitors</span>
                  <span className="text-sm font-medium text-accent">73 People</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveMap;