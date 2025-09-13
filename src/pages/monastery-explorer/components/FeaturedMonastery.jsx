import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const FeaturedMonastery = ({ monastery, onExplore, onVirtualTour }) => {
  return (
    <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl monastery-shadow overflow-hidden">
      <div className="grid lg:grid-cols-2 gap-0">
        {/* Image Section */}
        <div className="relative h-64 lg:h-full">
          <Image
            src={monastery?.image}
            alt={monastery?.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div className="absolute top-4 left-4">
            <div className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium flex items-center">
              <Icon name="Star" size={14} className="mr-1 fill-current" />
              Featured Monastery
            </div>
          </div>
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center text-white mb-2">
              <Icon name="MapPin" size={16} className="mr-2" />
              <span className="text-sm">{monastery?.location}</span>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-6 lg:p-8 flex flex-col justify-center">
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-1 bg-primary/20 text-primary rounded-full text-xs font-medium">
                {monastery?.tradition}
              </span>
              <span className="px-2 py-1 bg-muted text-muted-foreground rounded-full text-xs">
                Est. {monastery?.foundedYear}
              </span>
            </div>
            <h2 className="font-heading font-bold text-2xl lg:text-3xl text-foreground mb-3">
              {monastery?.name}
            </h2>
            <p className="text-muted-foreground text-base leading-relaxed mb-4">
              {monastery?.description}
            </p>
          </div>

          {/* Key Features */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="flex items-center">
              <Icon name="Users" size={18} className="text-primary mr-3" />
              <div>
                <p className="text-sm font-medium text-foreground">{monastery?.monkCount} Monks</p>
                <p className="text-xs text-muted-foreground">Resident community</p>
              </div>
            </div>
            <div className="flex items-center">
              <Icon name="Mountain" size={18} className="text-primary mr-3" />
              <div>
                <p className="text-sm font-medium text-foreground">{monastery?.elevation}m</p>
                <p className="text-xs text-muted-foreground">Above sea level</p>
              </div>
            </div>
            <div className="flex items-center">
              <Icon name="Clock" size={18} className="text-primary mr-3" />
              <div>
                <p className="text-sm font-medium text-foreground">{monastery?.visitingHours}</p>
                <p className="text-xs text-muted-foreground">Visiting hours</p>
              </div>
            </div>
            <div className="flex items-center">
              <Icon name="Camera" size={18} className="text-primary mr-3" />
              <div>
                <p className="text-sm font-medium text-foreground">
                  {monastery?.photographyAllowed ? 'Allowed' : 'Restricted'}
                </p>
                <p className="text-xs text-muted-foreground">Photography</p>
              </div>
            </div>
          </div>

          {/* Special Features */}
          <div className="mb-6">
            <h4 className="font-medium text-foreground mb-2">Special Features</h4>
            <div className="flex flex-wrap gap-2">
              {monastery?.specialFeatures?.map((feature, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-sm"
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="default"
              onClick={() => onExplore(monastery)}
              iconName="Compass"
              iconPosition="left"
              className="bg-primary hover:bg-primary/90 text-primary-foreground flex-1"
            >
              Explore Details
            </Button>
            <Button
              variant="outline"
              onClick={() => onVirtualTour(monastery)}
              iconName="Eye"
              iconPosition="left"
              className="flex-1"
            >
              Virtual Tour
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedMonastery;