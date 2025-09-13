import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const SearchFilters = ({ onSearch, onFilterChange, filters }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    { value: 'manuscripts', label: 'Ancient Manuscripts' },
    { value: 'oral-history', label: 'Oral History' },
    { value: 'teachings', label: 'Buddhist Teachings' },
    { value: 'rituals', label: 'Ritual Practices' },
    { value: 'architecture', label: 'Monastery Architecture' },
    { value: 'philosophy', label: 'Philosophy & Texts' }
  ];

  const monasteryOptions = [
    { value: 'all', label: 'All Monasteries' },
    { value: 'pemayangtse', label: 'Pemayangtse Monastery' },
    { value: 'rumtek', label: 'Rumtek Monastery' },
    { value: 'tashiding', label: 'Tashiding Monastery' },
    { value: 'enchey', label: 'Enchey Monastery' },
    { value: 'dubdi', label: 'Dubdi Monastery' }
  ];

  const languageOptions = [
    { value: 'all', label: 'All Languages' },
    { value: 'tibetan', label: 'Tibetan' },
    { value: 'sanskrit', label: 'Sanskrit' },
    { value: 'sikkimese', label: 'Sikkimese' },
    { value: 'english', label: 'English' },
    { value: 'nepali', label: 'Nepali' }
  ];

  const timePeriodOptions = [
    { value: 'all', label: 'All Periods' },
    { value: '8th-12th', label: '8th-12th Century' },
    { value: '13th-16th', label: '13th-16th Century' },
    { value: '17th-19th', label: '17th-19th Century' },
    { value: '20th-present', label: '20th Century-Present' }
  ];

  const handleSearch = (e) => {
    e?.preventDefault();
    onSearch(searchQuery);
  };

  const handleFilterChange = (key, value) => {
    onFilterChange({ ...filters, [key]: value });
  };

  return (
    <div className="bg-card border border-border rounded-lg monastery-shadow">
      <div className="p-6">
        {/* Search Bar */}
        <form onSubmit={handleSearch} className="mb-6">
          <div className="relative">
            <Input
              type="search"
              placeholder="Search manuscripts, teachings, oral histories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e?.target?.value)}
              className="pr-12"
            />
            <Button
              type="submit"
              variant="ghost"
              size="icon"
              className="absolute right-2 top-1/2 -translate-y-1/2"
            >
              <Icon name="Search" size={20} />
            </Button>
          </div>
        </form>

        {/* Filter Toggle */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-heading font-semibold text-card-foreground">Advanced Filters</h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
            iconPosition="right"
          >
            {isExpanded ? 'Hide Filters' : 'Show Filters'}
          </Button>
        </div>

        {/* Filters */}
        {isExpanded && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Select
              label="Category"
              options={categoryOptions}
              value={filters?.category}
              onChange={(value) => handleFilterChange('category', value)}
            />
            
            <Select
              label="Monastery"
              options={monasteryOptions}
              value={filters?.monastery}
              onChange={(value) => handleFilterChange('monastery', value)}
            />
            
            <Select
              label="Language"
              options={languageOptions}
              value={filters?.language}
              onChange={(value) => handleFilterChange('language', value)}
            />
            
            <Select
              label="Time Period"
              options={timePeriodOptions}
              value={filters?.timePeriod}
              onChange={(value) => handleFilterChange('timePeriod', value)}
            />
          </div>
        )}

        {/* Active Filters */}
        {Object.values(filters)?.some(value => value !== 'all') && (
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex flex-wrap gap-2">
              {Object.entries(filters)?.map(([key, value]) => {
                if (value === 'all') return null;
                const option = [...categoryOptions, ...monasteryOptions, ...languageOptions, ...timePeriodOptions]?.find(opt => opt?.value === value);
                return (
                  <div key={key} className="flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
                    <span>{option?.label}</span>
                    <button
                      onClick={() => handleFilterChange(key, 'all')}
                      className="hover:bg-primary/20 rounded-full p-0.5"
                    >
                      <Icon name="X" size={14} />
                    </button>
                  </div>
                );
              })}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onFilterChange({ category: 'all', monastery: 'all', language: 'all', timePeriod: 'all' })}
                className="text-muted-foreground hover:text-foreground"
              >
                Clear All
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchFilters;