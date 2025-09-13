import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const MonasteryCard = ({ monastery, onStartTour, featured = false }) => {
  return (
    <div className={`bg-card rounded-lg overflow-hidden monastery-shadow hover-elevation monastery-transition ${
      featured ? 'ring-2 ring-primary/20' : ''
    }`}>
      <div className="relative">
        <div className="aspect-video overflow-hidden">
          <Image
            src={monastery?.image}
            alt={monastery?.name}
            className="w-full h-full object-cover monastery-transition hover:scale-105"
          />
        </div>
        
        {/* Overlay Info */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"></div>
        
        {/* Status Badges */}
        <div className="absolute top-3 left-3 flex space-x-2">
          {monastery?.isLive && (
            <span className="bg-error text-error-foreground px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
              <div className="w-2 h-2 bg-error-foreground rounded-full animate-pulse"></div>
              <span>Live</span>
            </span>
          )}
          {monastery?.hasGuided && (
            <span className="bg-primary text-primary-foreground px-2 py-1 rounded-full text-xs font-medium">
              Guided
            </span>
          )}
          {featured && (
            <span className="bg-accent text-accent-foreground px-2 py-1 rounded-full text-xs font-medium">
              Featured
            </span>
          )}
        </div>

        {/* Quick Actions */}
        <div className="absolute top-3 right-3 flex space-x-2">
          <button className="w-8 h-8 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center monastery-transition hover:bg-background">
            <Icon name="Bookmark" size={16} className="text-foreground" />
          </button>
          <button className="w-8 h-8 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center monastery-transition hover:bg-background">
            <Icon name="Share2" size={16} className="text-foreground" />
          </button>
        </div>

        {/* Duration Badge */}
        <div className="absolute bottom-3 right-3 bg-background/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs text-foreground">
          {monastery?.duration}
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <h3 className="font-heading text-lg font-semibold text-card-foreground mb-1">
              {monastery?.name}
            </h3>
            <p className="text-sm text-muted-foreground flex items-center space-x-1">
              <Icon name="MapPin" size={14} />
              <span>{monastery?.location}</span>
            </p>
          </div>
          <div className="flex items-center space-x-1 text-warning">
            <Icon name="Star" size={14} fill="currentColor" />
            <span className="text-sm font-medium">{monastery?.rating}</span>
          </div>
        </div>

        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {monastery?.description}
        </p>

        {/* Features */}
        <div className="flex flex-wrap gap-2 mb-4">
          {monastery?.features?.slice(0, 3)?.map((feature, index) => (
            <span
              key={index}
              className="inline-flex items-center space-x-1 bg-muted text-muted-foreground px-2 py-1 rounded-full text-xs"
            >
              <Icon name={feature?.icon} size={12} />
              <span>{feature?.name}</span>
            </span>
          ))}
          {monastery?.features?.length > 3 && (
            <span className="text-xs text-muted-foreground px-2 py-1">
              +{monastery?.features?.length - 3} more
            </span>
          )}
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
          <div className="flex items-center space-x-1">
            <Icon name="Users" size={14} />
            <span>{monastery?.visitors} visitors</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Clock" size={14} />
            <span>Updated {monastery?.lastUpdated}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <Button
            variant="default"
            onClick={() => onStartTour(monastery)}
            iconName="Play"
            iconPosition="left"
            className="flex-1"
          >
            Start Virtual Tour
          </Button>
          <Button
            variant="outline"
            iconName="Info"
            className="w-10 h-10 p-0"
            title="More Information"
          />
        </div>
      </div>
    </div>
  );
};

export default MonasteryCard;