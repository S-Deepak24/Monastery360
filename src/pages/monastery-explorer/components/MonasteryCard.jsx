import React from 'react';

import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const MonasteryCard = ({ monastery, onViewDetails, onAddToPlanner }) => {
  const getTraditionColor = (tradition) => {
    const colors = {
      'Nyingma': 'bg-red-100 text-red-800',
      'Kagyu': 'bg-blue-100 text-blue-800',
      'Gelug': 'bg-yellow-100 text-yellow-800',
      'Sakya': 'bg-purple-100 text-purple-800'
    };
    return colors?.[tradition] || 'bg-gray-100 text-gray-800';
  };

  const getDifficultyIcon = (difficulty) => {
    const icons = {
      'Easy': 'Circle',
      'Moderate': 'CircleDot',
      'Difficult': 'Mountain'
    };
    return icons?.[difficulty] || 'Circle';
  };

  return (
    <div className="bg-card rounded-lg monastery-shadow hover-elevation monastery-transition overflow-hidden">
      <div className="relative">
        <Image
          src={monastery?.image}
          alt={monastery?.name}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-3 left-3">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTraditionColor(monastery?.tradition)}`}>
            {monastery?.tradition}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <div className="bg-background/90 backdrop-blur-sm rounded-full p-2">
            <Icon name="Heart" size={16} className="text-muted-foreground hover:text-primary monastery-transition cursor-pointer" />
          </div>
        </div>
        {monastery?.isOpen && (
          <div className="absolute bottom-3 left-3">
            <div className="bg-success/90 backdrop-blur-sm text-success-foreground px-2 py-1 rounded-full text-xs font-medium flex items-center">
              <Icon name="Clock" size={12} className="mr-1" />
              Open Now
            </div>
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-heading font-semibold text-lg text-card-foreground line-clamp-1">
            {monastery?.name}
          </h3>
          <div className="flex items-center text-warning ml-2">
            <Icon name="Star" size={14} className="fill-current" />
            <span className="text-sm font-medium ml-1">{monastery?.rating}</span>
          </div>
        </div>

        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {monastery?.description}
        </p>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-muted-foreground">
            <Icon name="MapPin" size={14} className="mr-2 text-primary" />
            <span>{monastery?.location}</span>
          </div>
          
          <div className="flex items-center text-sm text-muted-foreground">
            <Icon name="Calendar" size={14} className="mr-2 text-primary" />
            <span>Founded {monastery?.foundedYear}</span>
          </div>

          <div className="flex items-center text-sm text-muted-foreground">
            <Icon name="Users" size={14} className="mr-2 text-primary" />
            <span>{monastery?.monkCount} resident monks</span>
          </div>

          <div className="flex items-center text-sm text-muted-foreground">
            <Icon name={getDifficultyIcon(monastery?.difficulty)} size={14} className="mr-2 text-primary" />
            <span>{monastery?.difficulty} access</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1 mb-4">
          {monastery?.features?.slice(0, 3)?.map((feature, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full"
            >
              {feature}
            </span>
          ))}
          {monastery?.features?.length > 3 && (
            <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full">
              +{monastery?.features?.length - 3} more
            </span>
          )}
        </div>

        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onViewDetails(monastery)}
            className="flex-1"
            iconName="Eye"
            iconPosition="left"
            iconSize={14}
          >
            View Details
          </Button>
          <Button
            variant="default"
            size="sm"
            onClick={() => onAddToPlanner(monastery)}
            className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground"
            iconName="Plus"
            iconPosition="left"
            iconSize={14}
          >
            Add to Plan
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MonasteryCard;