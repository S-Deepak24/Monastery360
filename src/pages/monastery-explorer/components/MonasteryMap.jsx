import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MonasteryMap = ({ monasteries, selectedMonastery, onMonasterySelect, isVisible, onToggle }) => {
  const [mapView, setMapView] = useState('satellite'); // satellite, terrain, roadmap

  if (!isVisible) {
    return (
      <div className="fixed bottom-6 right-6 z-40">
        <Button
          variant="default"
          onClick={onToggle}
          iconName="Map"
          iconPosition="left"
          className="bg-primary hover:bg-primary/90 text-primary-foreground monastery-shadow"
        >
          Show Map
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm">
      <div className="h-full flex flex-col">
        {/* Map Header */}
        <div className="bg-card border-b border-border p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h3 className="font-heading font-semibold text-lg text-card-foreground">
                Monastery Map
              </h3>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-muted-foreground">View:</span>
                <select
                  value={mapView}
                  onChange={(e) => setMapView(e?.target?.value)}
                  className="text-sm border border-border rounded px-2 py-1 bg-background"
                >
                  <option value="satellite">Satellite</option>
                  <option value="terrain">Terrain</option>
                  <option value="roadmap">Roadmap</option>
                </select>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-muted-foreground">
                {monasteries?.length} monasteries
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={onToggle}
                iconName="X"
                iconSize={20}
              />
            </div>
          </div>
        </div>

        {/* Map Container */}
        <div className="flex-1 relative">
          <iframe
            width="100%"
            height="100%"
            loading="lazy"
            title="Sikkim Monasteries Map"
            referrerPolicy="no-referrer-when-downgrade"
            src={`https://www.google.com/maps?q=27.3389,88.6065&z=10&output=embed&t=${mapView}`}
            className="border-0"
          />

          {/* Map Overlay with Monastery Markers */}
          <div className="absolute inset-0 pointer-events-none">
            {/* Simulated monastery markers */}
            <div className="absolute top-1/4 left-1/3 pointer-events-auto">
              <button
                onClick={() => onMonasterySelect(monasteries?.[0])}
                className={`w-8 h-8 rounded-full flex items-center justify-center monastery-transition ${
                  selectedMonastery?.id === monasteries?.[0]?.id
                    ? 'bg-accent text-accent-foreground scale-110'
                    : 'bg-primary text-primary-foreground hover:scale-105'
                }`}
                title={monasteries?.[0]?.name}
              >
                <Icon name="Mountain" size={16} />
              </button>
            </div>
            
            <div className="absolute top-1/2 left-1/2 pointer-events-auto">
              <button
                onClick={() => onMonasterySelect(monasteries?.[1])}
                className={`w-8 h-8 rounded-full flex items-center justify-center monastery-transition ${
                  selectedMonastery?.id === monasteries?.[1]?.id
                    ? 'bg-accent text-accent-foreground scale-110'
                    : 'bg-primary text-primary-foreground hover:scale-105'
                }`}
                title={monasteries?.[1]?.name}
              >
                <Icon name="Mountain" size={16} />
              </button>
            </div>

            <div className="absolute top-2/3 left-2/5 pointer-events-auto">
              <button
                onClick={() => onMonasterySelect(monasteries?.[2])}
                className={`w-8 h-8 rounded-full flex items-center justify-center monastery-transition ${
                  selectedMonastery?.id === monasteries?.[2]?.id
                    ? 'bg-accent text-accent-foreground scale-110'
                    : 'bg-primary text-primary-foreground hover:scale-105'
                }`}
                title={monasteries?.[2]?.name}
              >
                <Icon name="Mountain" size={16} />
              </button>
            </div>
          </div>

          {/* Selected Monastery Info Card */}
          {selectedMonastery && (
            <div className="absolute bottom-4 left-4 right-4 bg-card rounded-lg monastery-shadow p-4 pointer-events-auto">
              <div className="flex items-start space-x-4">
                <img
                  src={selectedMonastery?.image}
                  alt={selectedMonastery?.name}
                  className="w-16 h-16 rounded-lg object-cover"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-heading font-semibold text-card-foreground truncate">
                    {selectedMonastery?.name}
                  </h4>
                  <p className="text-sm text-muted-foreground mb-2">
                    {selectedMonastery?.location}
                  </p>
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                    <span className="flex items-center">
                      <Icon name="Users" size={12} className="mr-1" />
                      {selectedMonastery?.monkCount} monks
                    </span>
                    <span className="flex items-center">
                      <Icon name="Star" size={12} className="mr-1" />
                      {selectedMonastery?.rating}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col space-y-2">
                  <Button
                    variant="default"
                    size="sm"
                    iconName="Eye"
                    iconSize={14}
                  >
                    View
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="Navigation"
                    iconSize={14}
                  >
                    Directions
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Map Legend */}
        <div className="bg-card border-t border-border p-4">
          <div className="flex items-center justify-center space-x-6 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-primary rounded-full"></div>
              <span className="text-muted-foreground">Monastery</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-accent rounded-full"></div>
              <span className="text-muted-foreground">Selected</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Navigation" size={16} className="text-muted-foreground" />
              <span className="text-muted-foreground">Click for directions</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MonasteryMap;