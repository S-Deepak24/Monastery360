import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const SearchBar = ({ onSearch, onQuizStart, searchQuery, onSearchChange }) => {
  const [isQuizModalOpen, setIsQuizModalOpen] = useState(false);

  const handleSubmit = (e) => {
    e?.preventDefault();
    onSearch(searchQuery);
  };

  const handleQuizClick = () => {
    setIsQuizModalOpen(true);
    onQuizStart();
  };

  return (
    <div className="bg-card rounded-lg monastery-shadow p-6">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Search Form */}
        <form onSubmit={handleSubmit} className="flex-1">
          <div className="relative">
            <Input
              type="search"
              placeholder="Search monasteries by name, location, or tradition..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e?.target?.value)}
              className="pr-12"
            />
            <button
              type="submit"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md monastery-transition hover:bg-muted"
            >
              <Icon name="Search" size={18} className="text-muted-foreground" />
            </button>
          </div>
        </form>

        {/* Quick Actions */}
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={handleQuizClick}
            iconName="HelpCircle"
            iconPosition="left"
            iconSize={16}
          >
            Compatibility Quiz
          </Button>
          <Button
            variant="ghost"
            iconName="MapPin"
            iconPosition="left"
            iconSize={16}
          >
            Near Me
          </Button>
        </div>
      </div>
      {/* Quick Filters */}
      <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border">
        <span className="text-sm text-muted-foreground mr-2">Quick filters:</span>
        {[
          { label: 'Open Now', icon: 'Clock' },
          { label: 'Photography Allowed', icon: 'Camera' },
          { label: 'Guest House', icon: 'Home' },
          { label: 'Meditation Retreats', icon: 'Lotus' }
        ]?.map((filter, index) => (
          <button
            key={index}
            className="flex items-center px-3 py-1 bg-muted hover:bg-primary/10 hover:text-primary rounded-full text-sm monastery-transition"
          >
            <Icon name={filter?.icon} size={14} className="mr-1" />
            {filter?.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchBar;