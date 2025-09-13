import React from 'react';

import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterPanel = ({ filters, onFilterChange, onClearAll, isOpen, onToggle }) => {
  const filterCategories = [
    {
      id: 'type',
      name: 'Experience Type',
      options: [
        { id: 'virtual-tour', label: 'Virtual Tours', count: 12 },
        { id: 'live-stream', label: 'Live Streams', count: 3 },
        { id: 'meditation', label: 'Guided Meditation', count: 8 },
        { id: 'ceremony', label: 'Sacred Ceremonies', count: 5 }
      ]
    },
    {
      id: 'monastery',
      name: 'Monastery',
      options: [
        { id: 'rumtek', label: 'Rumtek Monastery', count: 4 },
        { id: 'pemayangtse', label: 'Pemayangtse', count: 3 },
        { id: 'enchey', label: 'Enchey Monastery', count: 2 },
        { id: 'tashiding', label: 'Tashiding', count: 3 },
        { id: 'dubdi', label: 'Dubdi Monastery', count: 2 }
      ]
    },
    {
      id: 'duration',
      name: 'Duration',
      options: [
        { id: 'short', label: 'Under 15 minutes', count: 8 },
        { id: 'medium', label: '15-30 minutes', count: 12 },
        { id: 'long', label: '30+ minutes', count: 6 }
      ]
    },
    {
      id: 'features',
      name: 'Features',
      options: [
        { id: 'guided', label: 'Guided Narration', count: 15 },
        { id: 'interactive', label: 'Interactive Hotspots', count: 10 },
        { id: 'multilingual', label: 'Multiple Languages', count: 8 },
        { id: 'vr-ready', label: 'VR Compatible', count: 6 },
        { id: 'offline', label: 'Offline Available', count: 4 }
      ]
    },
    {
      id: 'difficulty',
      name: 'Spiritual Level',
      options: [
        { id: 'beginner', label: 'Beginner Friendly', count: 12 },
        { id: 'intermediate', label: 'Some Experience', count: 8 },
        { id: 'advanced', label: 'Advanced Practice', count: 4 }
      ]
    }
  ];

  const handleFilterToggle = (categoryId, optionId) => {
    const currentFilters = filters?.[categoryId] || [];
    const newFilters = currentFilters?.includes(optionId)
      ? currentFilters?.filter(id => id !== optionId)
      : [...currentFilters, optionId];
    
    onFilterChange(categoryId, newFilters);
  };

  const getActiveFilterCount = () => {
    return Object.values(filters)?.reduce((total, categoryFilters) => 
      total + (categoryFilters?.length || 0), 0
    );
  };

  return (
    <>
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden mb-4">
        <Button
          variant="outline"
          onClick={onToggle}
          iconName="Filter"
          iconPosition="left"
          className="w-full"
        >
          Filters {getActiveFilterCount() > 0 && `(${getActiveFilterCount()})`}
        </Button>
      </div>
      {/* Filter Panel */}
      <div className={`bg-card rounded-lg monastery-shadow ${
        isOpen ? 'block' : 'hidden lg:block'
      }`}>
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-lg font-semibold text-card-foreground">
              Filters
            </h2>
            {getActiveFilterCount() > 0 && (
              <Button
                variant="ghost"
                onClick={onClearAll}
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                Clear All
              </Button>
            )}
          </div>
          {getActiveFilterCount() > 0 && (
            <p className="text-sm text-muted-foreground mt-1">
              {getActiveFilterCount()} filter{getActiveFilterCount() !== 1 ? 's' : ''} applied
            </p>
          )}
        </div>

        <div className="p-4 space-y-6 max-h-96 lg:max-h-none overflow-y-auto">
          {filterCategories?.map((category) => (
            <div key={category?.id}>
              <h3 className="font-medium text-card-foreground mb-3">
                {category?.name}
              </h3>
              <div className="space-y-2">
                {category?.options?.map((option) => (
                  <div key={option?.id} className="flex items-center justify-between">
                    <Checkbox
                      label={option?.label}
                      checked={(filters?.[category?.id] || [])?.includes(option?.id)}
                      onChange={() => handleFilterToggle(category?.id, option?.id)}
                      className="flex-1"
                    />
                    <span className="text-sm text-muted-foreground ml-2">
                      {option?.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="p-4 border-t border-border">
          <div className="space-y-2">
            <Button
              variant="outline"
              iconName="Bookmark"
              iconPosition="left"
              className="w-full justify-start"
            >
              View Saved Tours
            </Button>
            <Button
              variant="outline"
              iconName="History"
              iconPosition="left"
              className="w-full justify-start"
            >
              Recent Visits
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default FilterPanel;