import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const LiveStreamCard = ({ stream, onJoin }) => {
  const [viewerCount, setViewerCount] = useState(stream?.viewers);
  const [timeRemaining, setTimeRemaining] = useState(stream?.timeRemaining);

  useEffect(() => {
    const interval = setInterval(() => {
      setViewerCount(prev => prev + Math.floor(Math.random() * 3) - 1);
      setTimeRemaining(prev => Math.max(0, prev - 1));
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  return (
    <div className="bg-card rounded-lg overflow-hidden monastery-shadow hover-elevation monastery-transition">
      <div className="relative">
        <div className="aspect-video overflow-hidden">
          <Image
            src={stream?.thumbnail}
            alt={stream?.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Live Indicator */}
        <div className="absolute top-3 left-3 bg-error text-error-foreground px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-2">
          <div className="w-2 h-2 bg-error-foreground rounded-full animate-pulse"></div>
          <span>LIVE</span>
        </div>

        {/* Viewer Count */}
        <div className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm text-foreground px-2 py-1 rounded-full text-sm flex items-center space-x-1">
          <Icon name="Users" size={14} />
          <span>{viewerCount}</span>
        </div>

        {/* Time Remaining */}
        {timeRemaining > 0 && (
          <div className="absolute bottom-3 right-3 bg-background/90 backdrop-blur-sm text-foreground px-2 py-1 rounded-full text-sm">
            {formatTime(timeRemaining)} left
          </div>
        )}

        {/* Play Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 monastery-transition bg-background/20">
          <div className="w-16 h-16 bg-primary/90 rounded-full flex items-center justify-center">
            <Icon name="Play" size={24} className="text-primary-foreground ml-1" />
          </div>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <h3 className="font-heading text-lg font-semibold text-card-foreground mb-1">
              {stream?.title}
            </h3>
            <p className="text-sm text-muted-foreground flex items-center space-x-1">
              <Icon name="MapPin" size={14} />
              <span>{stream?.monastery}</span>
            </p>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-success rounded-full"></div>
            <span className="text-sm text-success font-medium">Live</span>
          </div>
        </div>

        <p className="text-sm text-muted-foreground mb-4">
          {stream?.description}
        </p>

        {/* Stream Info */}
        <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Icon name="Clock" size={14} />
              <span>Started {stream?.startTime}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Mic" size={14} />
              <span>{stream?.language}</span>
            </div>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {stream?.tags?.map((tag, index) => (
            <span
              key={index}
              className="bg-muted text-muted-foreground px-2 py-1 rounded-full text-xs"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <Button
            variant="default"
            onClick={() => onJoin(stream)}
            iconName="Video"
            iconPosition="left"
            className="flex-1 bg-error hover:bg-error/90 text-error-foreground"
          >
            Join Live Stream
          </Button>
          <Button
            variant="outline"
            iconName="Bell"
            className="w-10 h-10 p-0"
            title="Set Reminder"
          />
        </div>
      </div>
    </div>
  );
};

export default LiveStreamCard;