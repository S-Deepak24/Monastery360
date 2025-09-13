import React from 'react';

import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterPanel = ({ 
  filters, 
  onFilterChange, 
  onClearFilters, 
  isOpen, 
  onToggle,
  monasteryCount 
}) => {
  const traditionOptions = [
    { value: '', label: 'All Traditions' },
    { value: 'Nyingma', label: 'Nyingma' },
    { value: 'Kagyu', label: 'Kagyu' },
    { value: 'Gelug', label: 'Gelug' },
    { value: 'Sakya', label: 'Sakya' }
  ];

  const difficultyOptions = [
    { value: '', label: 'All Difficulty Levels' },
    { value: 'Easy', label: 'Easy Access' },
    { value: 'Moderate', label: 'Moderate Trek' },
    { value: 'Difficult', label: 'Challenging Trek' }
  ];

  const elevationOptions = [
    { value: '', label: 'All Elevations' },
    { value: 'low', label: 'Below 2000m' },
    { value: 'medium', label: '2000m - 3500m' },
    { value: 'high', label: 'Above 3500m' }
  ];

  const focusAreas = [
    { id: 'meditation', label: 'Meditation Retreats' },
    { id: 'study', label: 'Buddhist Studies' },
    { id: 'festivals', label: 'Festival Celebrations' },
    { id: 'architecture', label: 'Historical Architecture' },
    { id: 'pilgrimage', label: 'Pilgrimage Sites' }
  ];

  const amenities = [
    { id: 'accommodation', label: 'Guest Accommodation' },
    { id: 'photography', label: 'Photography Allowed' },
    { id: 'guided_tours', label: 'Guided Tours' },
    { id: 'library', label: 'Library Access' },
    { id: 'meditation_hall', label: 'Public Meditation' }
  ];

  return (
    <>
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden mb-4">
        <Button
          variant="outline"
          onClick={onToggle}
          iconName={isOpen ? "X" : "Filter"}
          iconPosition="left"
          fullWidth
        >
          {isOpen ? 'Close Filters' : `Filters (${monasteryCount} monasteries)`}
        </Button>
      </div>
      {/* Filter Panel */}
      <div className={`bg-card rounded-lg monastery-shadow p-6 ${isOpen ? 'block' : 'hidden lg:block'}`}>
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-heading font-semibold text-lg text-card-foreground">
            Filter Monasteries
          </h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            iconName="RotateCcw"
            iconPosition="left"
            iconSize={14}
          >
            Clear All
          </Button>
        </div>

        <div className="space-y-6">
          {/* Buddhist Tradition */}
          <div>
            <Select
              label="Buddhist Tradition"
              options={traditionOptions}
              value={filters?.tradition}
              onChange={(value) => onFilterChange('tradition', value)}
            />
          </div>

          {/* Difficulty Level */}
          <div>
            <Select
              label="Access Difficulty"
              options={difficultyOptions}
              value={filters?.difficulty}
              onChange={(value) => onFilterChange('difficulty', value)}
            />
          </div>

          {/* Elevation */}
          <div>
            <Select
              label="Elevation Range"
              options={elevationOptions}
              value={filters?.elevation}
              onChange={(value) => onFilterChange('elevation', value)}
            />
          </div>

          {/* Spiritual Focus */}
          <div>
            <h4 className="font-medium text-card-foreground mb-3">Spiritual Focus</h4>
            <div className="space-y-2">
              {focusAreas?.map((focus) => (
                <Checkbox
                  key={focus?.id}
                  label={focus?.label}
                  checked={filters?.focus?.includes(focus?.id)}
                  onChange={(e) => {
                    const newFocus = e?.target?.checked
                      ? [...filters?.focus, focus?.id]
                      : filters?.focus?.filter(f => f !== focus?.id);
                    onFilterChange('focus', newFocus);
                  }}
                />
              ))}
            </div>
          </div>

          {/* Amenities */}
          <div>
            <h4 className="font-medium text-card-foreground mb-3">Available Amenities</h4>
            <div className="space-y-2">
              {amenities?.map((amenity) => (
                <Checkbox
                  key={amenity?.id}
                  label={amenity?.label}
                  checked={filters?.amenities?.includes(amenity?.id)}
                  onChange={(e) => {
                    const newAmenities = e?.target?.checked
                      ? [...filters?.amenities, amenity?.id]
                      : filters?.amenities?.filter(a => a !== amenity?.id);
                    onFilterChange('amenities', newAmenities);
                  }}
                />
              ))}
            </div>
          </div>

          {/* Open Now */}
          <div>
            <Checkbox
              label="Open for visitors now"
              description="Show only monasteries currently accepting visitors"
              checked={filters?.openNow}
              onChange={(e) => onFilterChange('openNow', e?.target?.checked)}
            />
          </div>
        </div>

        {/* Results Count */}
        <div className="mt-6 pt-4 border-t border-border">
          <p className="text-sm text-muted-foreground text-center">
            Showing {monasteryCount} monasteries
          </p>
        </div>
      </div>
    </>
  );
};

export default FilterPanel;