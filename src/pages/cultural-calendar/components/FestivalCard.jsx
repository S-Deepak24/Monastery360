import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const FestivalCard = ({ festival, onViewDetails, onAddToCalendar }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const formatDate = (date) => {
    return new Intl.DateTimeFormat('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })?.format(new Date(date));
  };

  const getDaysUntil = (date) => {
    const today = new Date();
    const eventDate = new Date(date);
    const diffTime = eventDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysUntil = getDaysUntil(festival?.date);

  return (
    <div className="bg-card border border-border rounded-lg monastery-shadow hover-elevation monastery-transition overflow-hidden">
      {/* Festival Image */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={festival?.image}
          alt={festival?.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4">
          <div className={`px-3 py-1 rounded-full text-xs font-medium ${
            festival?.significance === 'Major' ?'bg-accent text-accent-foreground' 
              : festival?.significance === 'Important' ?'bg-primary text-primary-foreground' :'bg-secondary text-secondary-foreground'
          }`}>
            {festival?.significance}
          </div>
        </div>
        {daysUntil > 0 && daysUntil <= 30 && (
          <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full">
            <span className="text-sm font-medium text-foreground">
              {daysUntil} days left
            </span>
          </div>
        )}
      </div>
      {/* Festival Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="font-heading text-xl font-semibold text-card-foreground mb-2">
              {festival?.name}
            </h3>
            <p className="text-sm text-muted-foreground mb-1">
              {festival?.tibetanName}
            </p>
            <p className="text-sm font-medium text-primary">
              {formatDate(festival?.date)}
            </p>
          </div>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 rounded-md monastery-transition hover:bg-muted"
            aria-label={isExpanded ? 'Collapse details' : 'Expand details'}
          >
            <Icon 
              name={isExpanded ? "ChevronUp" : "ChevronDown"} 
              size={20} 
            />
          </button>
        </div>

        {/* Festival Description */}
        <p className="text-muted-foreground mb-4 line-clamp-2">
          {festival?.description}
        </p>

        {/* Quick Info */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="flex items-center space-x-2">
            <Icon name="MapPin" size={16} className="text-primary" />
            <span className="text-sm text-card-foreground">
              {festival?.monasteries?.length} Monasteries
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Clock" size={16} className="text-primary" />
            <span className="text-sm text-card-foreground">
              {festival?.duration}
            </span>
          </div>
        </div>

        {/* Expanded Content */}
        {isExpanded && (
          <div className="border-t border-border pt-4 mt-4 space-y-4">
            {/* Religious Significance */}
            <div>
              <h4 className="font-medium text-card-foreground mb-2 flex items-center">
                <Icon name="Star" size={16} className="mr-2 text-accent" />
                Religious Significance
              </h4>
              <p className="text-sm text-muted-foreground">
                {festival?.significance_description}
              </p>
            </div>

            {/* Participating Monasteries */}
            <div>
              <h4 className="font-medium text-card-foreground mb-2 flex items-center">
                <Icon name="Mountain" size={16} className="mr-2 text-accent" />
                Participating Monasteries
              </h4>
              <div className="flex flex-wrap gap-2">
                {festival?.monasteries?.map((monastery, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md"
                  >
                    {monastery}
                  </span>
                ))}
              </div>
            </div>

            {/* Visitor Guidelines */}
            <div>
              <h4 className="font-medium text-card-foreground mb-2 flex items-center">
                <Icon name="Info" size={16} className="mr-2 text-accent" />
                Visitor Guidelines
              </h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                {festival?.visitor_guidelines?.map((guideline, index) => (
                  <li key={index} className="flex items-start">
                    <Icon name="Check" size={14} className="mr-2 mt-0.5 text-success flex-shrink-0" />
                    {guideline}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex space-x-3 mt-6">
          <Button
            variant="default"
            onClick={() => onViewDetails(festival)}
            className="flex-1"
            iconName="Eye"
            iconPosition="left"
          >
            View Details
          </Button>
          <Button
            variant="outline"
            onClick={() => onAddToCalendar(festival)}
            iconName="Calendar"
            iconPosition="left"
          >
            Add to Calendar
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FestivalCard;