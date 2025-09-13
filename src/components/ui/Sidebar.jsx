import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Sidebar = ({ isCollapsed = false, onToggle }) => {
  const [isHovered, setIsHovered] = useState(false);
  const location = useLocation();

  const navigationItems = [
    { 
      name: 'Sacred Gateway', 
      path: '/homepage-sacred-gateway', 
      icon: 'Home',
      description: 'Your spiritual journey begins'
    },
    { 
      name: 'Monastery Explorer', 
      path: '/monastery-explorer', 
      icon: 'Mountain',
      description: 'Discover sacred places'
    },
    { 
      name: 'Virtual Sanctuary', 
      path: '/virtual-sanctuary', 
      icon: 'Eye',
      description: 'Immersive monastery tours'
    },
    { 
      name: 'Cultural Calendar', 
      path: '/cultural-calendar', 
      icon: 'Calendar',
      description: 'Sacred festivals & events'
    },
    { 
      name: 'Wisdom Archive', 
      path: '/wisdom-archive', 
      icon: 'BookOpen',
      description: 'Ancient teachings & texts'
    },
    { 
      name: 'Pilgrimage Planner', 
      path: '/pilgrimage-planner', 
      icon: 'MapPin',
      description: 'Plan your sacred journey'
    },
  ];

  const isActivePath = (path) => location?.pathname === path;
  const shouldShowExpanded = !isCollapsed || isHovered;

  return (
    <aside 
      className={`fixed left-0 top-16 bottom-0 z-40 bg-card border-r border-border monastery-shadow monastery-transition ${
        shouldShowExpanded ? 'w-72' : 'w-16'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between">
            {shouldShowExpanded && (
              <div className="flex-1">
                <h2 className="font-heading font-semibold text-card-foreground">Sacred Navigation</h2>
                <p className="text-xs text-muted-foreground mt-1">Explore mindfully</p>
              </div>
            )}
            {onToggle && (
              <button
                onClick={onToggle}
                className="p-2 rounded-md monastery-transition hover:bg-muted"
                aria-label="Toggle sidebar"
              >
                <Icon 
                  name={isCollapsed ? "ChevronRight" : "ChevronLeft"} 
                  size={16} 
                />
              </button>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navigationItems?.map((item) => (
            <Link
              key={item?.path}
              to={item?.path}
              className={`group flex items-center space-x-3 p-3 rounded-lg monastery-transition hover-elevation ${
                isActivePath(item?.path)
                  ? 'bg-primary/10 text-primary border border-primary/20' :'text-card-foreground hover:bg-muted hover:text-foreground'
              }`}
              title={!shouldShowExpanded ? item?.name : ''}
            >
              <div className="flex-shrink-0">
                <Icon 
                  name={item?.icon} 
                  size={20}
                  className={isActivePath(item?.path) ? 'text-primary' : ''}
                />
              </div>
              
              {shouldShowExpanded && (
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm truncate">{item?.name}</div>
                  <div className="text-xs text-muted-foreground truncate mt-0.5">
                    {item?.description}
                  </div>
                </div>
              )}
              
              {shouldShowExpanded && isActivePath(item?.path) && (
                <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
              )}
            </Link>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-border">
          {shouldShowExpanded ? (
            <div className="space-y-3">
              <Button 
                variant="default" 
                fullWidth
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
              >
                <Icon name="Compass" size={16} className="mr-2" />
                Begin Journey
              </Button>
              
              <div className="text-center">
                <p className="text-xs text-muted-foreground">
                  "The journey of a thousand miles begins with a single step"
                </p>
                <p className="text-xs text-muted-foreground mt-1 font-medium">
                  - Lao Tzu
                </p>
              </div>
            </div>
          ) : (
            <button
              className="w-full p-3 rounded-lg monastery-transition hover:bg-muted flex items-center justify-center"
              title="Begin Sacred Journey"
            >
              <Icon name="Compass" size={20} className="text-accent" />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;