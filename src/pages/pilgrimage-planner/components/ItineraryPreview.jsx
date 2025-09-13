import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const ItineraryPreview = ({ itinerary, onBook, onModify }) => {
  const [activeDay, setActiveDay] = useState(0);

  if (!itinerary) {
    return (
      <div className="bg-card border border-border rounded-lg p-8 text-center">
        <Icon name="Calendar" size={48} className="text-muted-foreground mx-auto mb-4" />
        <h3 className="font-heading font-semibold text-lg text-card-foreground mb-2">
          Your Itinerary Preview
        </h3>
        <p className="text-muted-foreground">
          Complete your customization to see your personalized pilgrimage itinerary
        </p>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="p-6 border-b border-border">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="font-heading font-semibold text-xl text-card-foreground mb-2">
              {itinerary?.title}
            </h3>
            <p className="text-muted-foreground">{itinerary?.description}</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-card-foreground">
              ₹{itinerary?.totalCost?.toLocaleString()}
            </div>
            <div className="text-sm text-muted-foreground">per person</div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="text-center">
            <Icon name="Calendar" size={20} className="text-primary mx-auto mb-1" />
            <div className="text-sm font-medium text-card-foreground">{itinerary?.duration} Days</div>
            <div className="text-xs text-muted-foreground">Duration</div>
          </div>
          <div className="text-center">
            <Icon name="MapPin" size={20} className="text-primary mx-auto mb-1" />
            <div className="text-sm font-medium text-card-foreground">{itinerary?.monasteries} Sites</div>
            <div className="text-xs text-muted-foreground">Monasteries</div>
          </div>
          <div className="text-center">
            <Icon name="Users" size={20} className="text-primary mx-auto mb-1" />
            <div className="text-sm font-medium text-card-foreground">{itinerary?.groupSize} People</div>
            <div className="text-xs text-muted-foreground">Group Size</div>
          </div>
          <div className="text-center">
            <Icon name="Mountain" size={20} className="text-primary mx-auto mb-1" />
            <div className="text-sm font-medium text-card-foreground">{itinerary?.difficulty}</div>
            <div className="text-xs text-muted-foreground">Difficulty</div>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-semibold text-card-foreground">Daily Itinerary</h4>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setActiveDay(Math.max(0, activeDay - 1))}
              disabled={activeDay === 0}
              className="p-1 rounded-md monastery-transition hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Icon name="ChevronLeft" size={16} />
            </button>
            <span className="text-sm text-muted-foreground">
              Day {activeDay + 1} of {itinerary?.days?.length}
            </span>
            <button
              onClick={() => setActiveDay(Math.min(itinerary?.days?.length - 1, activeDay + 1))}
              disabled={activeDay === itinerary?.days?.length - 1}
              className="p-1 rounded-md monastery-transition hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Icon name="ChevronRight" size={16} />
            </button>
          </div>
        </div>

        <div className="bg-muted/30 rounded-lg p-4 mb-6">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-semibold text-sm">
              {activeDay + 1}
            </div>
            <div>
              <h5 className="font-semibold text-card-foreground">{itinerary?.days?.[activeDay]?.title}</h5>
              <p className="text-sm text-muted-foreground">{itinerary?.days?.[activeDay]?.location}</p>
            </div>
          </div>

          <div className="space-y-3">
            {itinerary?.days?.[activeDay]?.activities?.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="w-16 text-xs text-muted-foreground font-medium mt-1">
                  {activity?.time}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <Icon name={activity?.icon} size={16} className="text-primary" />
                    <span className="font-medium text-card-foreground">{activity?.name}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{activity?.description}</p>
                  {activity?.image && (
                    <div className="mt-2 w-full h-32 rounded-md overflow-hidden">
                      <Image
                        src={activity?.image}
                        alt={activity?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Home" size={16} className="text-primary" />
              <span className="font-medium text-card-foreground">Accommodation</span>
            </div>
            <p className="text-sm text-muted-foreground">{itinerary?.accommodation}</p>
          </div>
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Car" size={16} className="text-primary" />
              <span className="font-medium text-card-foreground">Transport</span>
            </div>
            <p className="text-sm text-muted-foreground">{itinerary?.transport}</p>
          </div>
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Utensils" size={16} className="text-primary" />
              <span className="font-medium text-card-foreground">Meals</span>
            </div>
            <p className="text-sm text-muted-foreground">{itinerary?.meals}</p>
          </div>
        </div>

        <div className="bg-warning/10 border border-warning/20 rounded-lg p-4 mb-6">
          <div className="flex items-start space-x-3">
            <Icon name="Info" size={20} className="text-warning mt-0.5" />
            <div>
              <h6 className="font-semibold text-card-foreground mb-2">Important Notes</h6>
              <ul className="text-sm text-muted-foreground space-y-1">
                {itinerary?.importantNotes?.map((note, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="w-1 h-1 bg-muted-foreground rounded-full mt-2 flex-shrink-0"></span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            variant="outline"
            onClick={onModify}
            className="flex-1"
          >
            <Icon name="Edit" size={16} className="mr-2" />
            Modify Itinerary
          </Button>
          <Button
            variant="default"
            onClick={() => onBook(itinerary)}
            className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground"
          >
            <Icon name="Calendar" size={16} className="mr-2" />
            Book This Pilgrimage
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ItineraryPreview;