import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const JourneyTemplateCard = ({ template, onSelect, isSelected }) => {
  return (
    <div className={`relative bg-card border rounded-lg p-6 monastery-transition hover-elevation cursor-pointer ${
      isSelected ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
    }`} onClick={() => onSelect(template)}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
            isSelected ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
          }`}>
            <Icon name={template?.icon} size={24} />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-lg text-card-foreground">{template?.name}</h3>
            <p className="text-sm text-muted-foreground">{template?.duration} • {template?.difficulty}</p>
          </div>
        </div>
        {isSelected && (
          <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
            <Icon name="Check" size={16} className="text-primary-foreground" />
          </div>
        )}
      </div>
      <p className="text-card-foreground mb-4 leading-relaxed">{template?.description}</p>
      <div className="space-y-3 mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="MapPin" size={16} className="text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            {template?.monasteries} monasteries • {template?.locations}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="Users" size={16} className="text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Best for: {template?.suitableFor}</span>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="Calendar" size={16} className="text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Ideal months: {template?.bestMonths}</span>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 mb-4">
        {template?.highlights?.map((highlight, index) => (
          <span key={index} className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md">
            {highlight}
          </span>
        ))}
      </div>
      <div className="flex items-center justify-between">
        <div className="text-sm">
          <span className="text-muted-foreground">Starting from </span>
          <span className="font-semibold text-card-foreground">₹{template?.priceRange?.min?.toLocaleString()}</span>
          <span className="text-muted-foreground"> per person</span>
        </div>
        <Button 
          variant={isSelected ? "default" : "outline"} 
          size="sm"
          className={isSelected ? "bg-primary hover:bg-primary/90" : ""}
        >
          {isSelected ? "Selected" : "Select Template"}
        </Button>
      </div>
    </div>
  );
};

export default JourneyTemplateCard;