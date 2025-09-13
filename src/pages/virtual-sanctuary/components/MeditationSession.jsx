import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const MeditationSession = ({ session, onStart, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(70);
  const [selectedAmbience, setSelectedAmbience] = useState('monastery');

  const ambienceOptions = [
    { id: 'monastery', name: 'Monastery Bells', icon: 'Bell' },
    { id: 'chanting', name: 'Tibetan Chanting', icon: 'Music' },
    { id: 'nature', name: 'Mountain Breeze', icon: 'Wind' },
    { id: 'silence', name: 'Pure Silence', icon: 'VolumeX' }
  ];

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= session?.duration * 60) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, session?.duration]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins?.toString()?.padStart(2, '0')}:${secs?.toString()?.padStart(2, '0')}`;
  };

  const progress = (currentTime / (session?.duration * 60)) * 100;

  const togglePlayPause = () => {
    if (!isPlaying && currentTime === 0) {
      onStart(session);
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-xl max-w-2xl w-full monastery-shadow">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="font-heading text-xl font-semibold text-card-foreground">
              {session?.title}
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Guided by {session?.guide} • {session?.duration} minutes
            </p>
          </div>
          <Button variant="ghost" onClick={onClose} iconName="X" className="w-10 h-10 p-0" />
        </div>

        {/* Main Content */}
        <div className="p-6">
          {/* Session Image */}
          <div className="aspect-video rounded-lg overflow-hidden mb-6">
            <Image
              src={session?.image}
              alt={session?.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Description */}
          <p className="text-muted-foreground mb-6 leading-relaxed">
            {session?.description}
          </p>

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(session?.duration * 60)}</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full monastery-transition"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center space-x-4 mb-6">
            <Button
              variant="outline"
              onClick={() => setCurrentTime(Math.max(0, currentTime - 30))}
              iconName="RotateCcw"
              disabled={currentTime === 0}
            />
            
            <Button
              variant="default"
              onClick={togglePlayPause}
              iconName={isPlaying ? "Pause" : "Play"}
              className="w-16 h-16 rounded-full text-lg"
            />
            
            <Button
              variant="outline"
              onClick={() => setCurrentTime(Math.min(session?.duration * 60, currentTime + 30))}
              iconName="RotateCw"
              disabled={currentTime >= session?.duration * 60}
            />
          </div>

          {/* Ambience Selection */}
          <div className="mb-6">
            <h3 className="font-medium text-card-foreground mb-3">Background Ambience</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {ambienceOptions?.map((option) => (
                <button
                  key={option?.id}
                  onClick={() => setSelectedAmbience(option?.id)}
                  className={`flex items-center space-x-2 p-3 rounded-lg monastery-transition ${
                    selectedAmbience === option?.id
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon name={option?.icon} size={16} />
                  <span className="text-sm">{option?.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Volume Control */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-medium text-card-foreground">Volume</h3>
              <span className="text-sm text-muted-foreground">{volume}%</span>
            </div>
            <div className="flex items-center space-x-3">
              <Icon name="VolumeX" size={16} className="text-muted-foreground" />
              <input
                type="range"
                min="0"
                max="100"
                value={volume}
                onChange={(e) => setVolume(parseInt(e?.target?.value))}
                className="flex-1 h-2 bg-muted rounded-lg appearance-none cursor-pointer"
              />
              <Icon name="Volume2" size={16} className="text-muted-foreground" />
            </div>
          </div>

          {/* Session Benefits */}
          <div className="bg-muted/50 rounded-lg p-4">
            <h3 className="font-medium text-card-foreground mb-2">Session Benefits</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-muted-foreground">
              {session?.benefits?.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Icon name="Check" size={14} className="text-success" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MeditationSession;