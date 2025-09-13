import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const VirtualTourViewer = ({ monastery, onClose }) => {
  const [currentView, setCurrentView] = useState('main-hall');
  const [viewMode, setViewMode] = useState('spiritual');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showHotspots, setShowHotspots] = useState(true);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const viewerRef = useRef(null);

  const viewModes = [
    { id: 'spiritual', name: 'Spiritual Focus', icon: 'Heart', description: 'Prayer halls & meditation spaces' },
    { id: 'architectural', name: 'Architecture', icon: 'Building', description: 'Design elements & structure' },
    { id: 'cultural', name: 'Cultural Life', icon: 'Users', description: 'Daily monastic activities' }
  ];

  const views = {
    'main-hall': {
      name: 'Main Shrine Room',
      image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1200&h=600&fit=crop',
      hotspots: [
        { x: 30, y: 40, title: 'Golden Buddha Statue', description: 'Central meditation focus representing enlightenment' },
        { x: 70, y: 25, title: 'Thangka Paintings', description: 'Sacred Buddhist art depicting spiritual teachings' },
        { x: 50, y: 80, title: 'Prayer Cushions', description: 'Traditional meditation seating for practitioners' }
      ]
    },
    'prayer-hall': {
      name: 'Prayer Hall',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&h=600&fit=crop',
      hotspots: [
        { x: 25, y: 30, title: 'Prayer Wheels', description: 'Spinning wheels containing sacred mantras' },
        { x: 60, y: 45, title: 'Altar Setup', description: 'Offerings and ritual implements' },
        { x: 80, y: 60, title: 'Monk Seating', description: 'Traditional arrangement for group prayers' }
      ]
    },
    'meditation-garden': {
      name: 'Meditation Garden',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=600&fit=crop',
      hotspots: [
        { x: 40, y: 50, title: 'Sacred Tree', description: 'Ancient tree for contemplative meditation' },
        { x: 70, y: 70, title: 'Stone Benches', description: 'Quiet spaces for reflection' },
        { x: 20, y: 30, title: 'Prayer Flags', description: 'Colorful flags carrying prayers on the wind' }
      ]
    }
  };

  const currentViewData = views?.[currentView];

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      viewerRef?.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const toggleAudio = () => {
    setAudioEnabled(!audioEnabled);
    if (audioEnabled) {
      setIsPlaying(false);
    }
  };

  const startGuidedMeditation = () => {
    setIsPlaying(true);
    // Simulate meditation session
    setTimeout(() => setIsPlaying(false), 600000); // 10 minutes
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  return (
    <div className="fixed inset-0 bg-background z-50 flex flex-col">
      {/* Header Controls */}
      <div className="flex items-center justify-between p-4 bg-card border-b border-border">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" onClick={onClose} iconName="ArrowLeft" iconPosition="left">
            Back to Sanctuary
          </Button>
          <div>
            <h2 className="font-heading text-xl font-semibold text-card-foreground">
              {monastery?.name}
            </h2>
            <p className="text-sm text-muted-foreground">{currentViewData?.name}</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {/* View Mode Selector */}
          <div className="flex bg-muted rounded-lg p-1">
            {viewModes?.map((mode) => (
              <button
                key={mode?.id}
                onClick={() => setViewMode(mode?.id)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm monastery-transition ${
                  viewMode === mode?.id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
                title={mode?.description}
              >
                <Icon name={mode?.icon} size={16} />
                <span className="hidden md:inline">{mode?.name}</span>
              </button>
            ))}
          </div>

          {/* Audio Controls */}
          <Button
            variant="outline"
            onClick={toggleAudio}
            iconName={audioEnabled ? "Volume2" : "VolumeX"}
            className={audioEnabled ? 'text-primary' : 'text-muted-foreground'}
          />

          {/* Fullscreen Toggle */}
          <Button
            variant="outline"
            onClick={toggleFullscreen}
            iconName={isFullscreen ? "Minimize" : "Maximize"}
          />
        </div>
      </div>
      {/* Main Viewer */}
      <div className="flex-1 relative" ref={viewerRef}>
        <div className="relative w-full h-full overflow-hidden">
          <Image
            src={currentViewData?.image}
            alt={currentViewData?.name}
            className="w-full h-full object-cover"
          />

          {/* Interactive Hotspots */}
          {showHotspots && currentViewData?.hotspots?.map((hotspot, index) => (
            <div
              key={index}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
              style={{ left: `${hotspot?.x}%`, top: `${hotspot?.y}%` }}
            >
              <div className="w-6 h-6 bg-primary rounded-full border-2 border-background animate-pulse hover:animate-none monastery-transition hover:scale-110">
                <div className="w-full h-full bg-primary/20 rounded-full animate-ping"></div>
              </div>
              
              {/* Tooltip */}
              <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-popover border border-border rounded-lg p-3 min-w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible monastery-transition monastery-shadow">
                <h4 className="font-medium text-popover-foreground mb-1">{hotspot?.title}</h4>
                <p className="text-sm text-muted-foreground">{hotspot?.description}</p>
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-border"></div>
              </div>
            </div>
          ))}

          {/* Meditation Overlay */}
          {isPlaying && (
            <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
                  <Icon name="Play" size={24} className="text-primary" />
                </div>
                <h3 className="font-heading text-xl text-foreground">Guided Meditation in Progress</h3>
                <p className="text-muted-foreground">Follow the monk's gentle guidance</p>
                <Button variant="outline" onClick={() => setIsPlaying(false)}>
                  End Session
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Navigation */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-card/90 backdrop-blur-sm border border-border rounded-lg p-2">
          <div className="flex items-center space-x-2">
            {Object.entries(views)?.map(([key, view]) => (
              <button
                key={key}
                onClick={() => setCurrentView(key)}
                className={`px-3 py-2 rounded-md text-sm monastery-transition ${
                  currentView === key
                    ? 'bg-primary text-primary-foreground'
                    : 'text-card-foreground hover:bg-muted'
                }`}
              >
                {view?.name}
              </button>
            ))}
          </div>
        </div>

        {/* Side Controls */}
        <div className="absolute right-4 top-1/2 transform -translate-y-1/2 space-y-2">
          <Button
            variant="outline"
            onClick={() => setShowHotspots(!showHotspots)}
            iconName={showHotspots ? "Eye" : "EyeOff"}
            className="w-12 h-12 bg-card/90 backdrop-blur-sm"
            title="Toggle Hotspots"
          />
          
          {audioEnabled && (
            <Button
              variant="outline"
              onClick={startGuidedMeditation}
              iconName="Play"
              className="w-12 h-12 bg-card/90 backdrop-blur-sm"
              title="Start Guided Meditation"
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default VirtualTourViewer;