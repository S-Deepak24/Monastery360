import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigationItems = [
    { name: 'Sacred Gateway', path: '/homepage-sacred-gateway', icon: 'Home' },
    { name: 'Monastery Explorer', path: '/monastery-explorer', icon: 'Mountain' },
    { name: 'Virtual Sanctuary', path: '/virtual-sanctuary', icon: 'Eye' },
    { name: 'Cultural Calendar', path: '/cultural-calendar', icon: 'Calendar' },
    { name: 'Wisdom Archive', path: '/wisdom-archive', icon: 'BookOpen' },
  ];

  const secondaryItems = [
    { name: 'Pilgrimage Planner', path: '/pilgrimage-planner', icon: 'MapPin' },
  ];

  const isActivePath = (path) => location?.pathname === path;

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border monastery-shadow">
      <div className="w-full">
        <div className="flex items-center justify-between h-16 px-6">
          {/* Logo */}
          <Link to="/homepage-sacred-gateway" className="flex items-center space-x-3 monastery-transition hover:opacity-80">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                className="w-6 h-6 text-primary-foreground"
                fill="currentColor"
              >
                <path d="M12 2L2 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-10-5z"/>
                <path d="M12 6L6 9v6c0 3.33 2.31 5.84 6 6.6 3.69-.76 6-3.27 6-6.6V9l-6-3z" fill="var(--color-background)"/>
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-semibold text-lg text-foreground">Monastery360</span>
              <span className="text-xs text-muted-foreground -mt-1">Sacred Digital Preservation</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md monastery-transition hover:bg-muted ${
                  isActivePath(item?.path)
                    ? 'bg-primary/10 text-primary border border-primary/20' :'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon name={item?.icon} size={16} />
                <span className="text-sm font-medium">{item?.name}</span>
              </Link>
            ))}
            
            {/* More Menu */}
            <div className="relative group">
              <button className="flex items-center space-x-2 px-4 py-2 rounded-md monastery-transition hover:bg-muted text-muted-foreground hover:text-foreground">
                <Icon name="MoreHorizontal" size={16} />
                <span className="text-sm font-medium">More</span>
              </button>
              
              {/* Dropdown */}
              <div className="absolute right-0 top-full mt-2 w-48 bg-popover border border-border rounded-md monastery-shadow opacity-0 invisible group-hover:opacity-100 group-hover:visible monastery-transition">
                <div className="py-2">
                  {secondaryItems?.map((item) => (
                    <Link
                      key={item?.path}
                      to={item?.path}
                      className={`flex items-center space-x-3 px-4 py-2 monastery-transition hover:bg-muted ${
                        isActivePath(item?.path)
                          ? 'bg-primary/10 text-primary' :'text-popover-foreground hover:text-foreground'
                      }`}
                    >
                      <Icon name={item?.icon} size={16} />
                      <span className="text-sm">{item?.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Button variant="default" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              Begin Sacred Journey
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="lg:hidden p-2 rounded-md monastery-transition hover:bg-muted"
            aria-label="Toggle mobile menu"
          >
            <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={24} />
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-background border-t border-border">
            <nav className="px-6 py-4 space-y-2">
              {[...navigationItems, ...secondaryItems]?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-md monastery-transition ${
                    isActivePath(item?.path)
                      ? 'bg-primary/10 text-primary border border-primary/20' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon name={item?.icon} size={20} />
                  <span className="font-medium">{item?.name}</span>
                </Link>
              ))}
              
              <div className="pt-4 border-t border-border">
                <Button 
                  variant="default" 
                  fullWidth 
                  className="bg-accent hover:bg-accent/90 text-accent-foreground"
                >
                  Begin Sacred Journey
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;