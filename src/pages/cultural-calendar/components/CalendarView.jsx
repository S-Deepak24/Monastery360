import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CalendarView = ({ festivals, onDateSelect, selectedDate }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [viewMode, setViewMode] = useState('month'); // month, week, list

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const getDaysInMonth = (date) => {
    const year = date?.getFullYear();
    const month = date?.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay?.getDate();
    const startingDayOfWeek = firstDay?.getDay();

    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days?.push(null);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days?.push(new Date(year, month, day));
    }
    
    return days;
  };

  const getFestivalsForDate = (date) => {
    if (!date) return [];
    const dateString = date?.toISOString()?.split('T')?.[0];
    return festivals?.filter(festival => {
      const festivalDate = new Date(festival.date)?.toISOString()?.split('T')?.[0];
      return festivalDate === dateString;
    });
  };

  const navigateMonth = (direction) => {
    const newMonth = new Date(currentMonth);
    newMonth?.setMonth(currentMonth?.getMonth() + direction);
    setCurrentMonth(newMonth);
  };

  const isToday = (date) => {
    if (!date) return false;
    const today = new Date();
    return date?.toDateString() === today?.toDateString();
  };

  const isSelected = (date) => {
    if (!date || !selectedDate) return false;
    return date?.toDateString() === selectedDate?.toDateString();
  };

  const days = getDaysInMonth(currentMonth);

  return (
    <div className="bg-card border border-border rounded-lg monastery-shadow">
      {/* Calendar Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-heading text-xl font-semibold text-card-foreground">
              {monthNames?.[currentMonth?.getMonth()]} {currentMonth?.getFullYear()}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Sacred festivals and monastery events
            </p>
          </div>
          
          <div className="flex items-center space-x-2">
            {/* View Mode Toggle */}
            <div className="flex bg-muted rounded-lg p-1">
              {[
                { key: 'month', icon: 'Calendar', label: 'Month' },
                { key: 'list', icon: 'List', label: 'List' }
              ]?.map((mode) => (
                <button
                  key={mode?.key}
                  onClick={() => setViewMode(mode?.key)}
                  className={`px-3 py-1 rounded-md text-sm font-medium monastery-transition ${
                    viewMode === mode?.key
                      ? 'bg-background text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                  title={mode?.label}
                >
                  <Icon name={mode?.icon} size={16} />
                </button>
              ))}
            </div>
            
            {/* Navigation */}
            <div className="flex items-center space-x-1">
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigateMonth(-1)}
                iconName="ChevronLeft"
              />
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentMonth(new Date())}
              >
                Today
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigateMonth(1)}
                iconName="ChevronRight"
              />
            </div>
          </div>
        </div>

        {/* Lunar Calendar Info */}
        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
          <div className="flex items-center space-x-2">
            <Icon name="Moon" size={16} className="text-accent" />
            <span>Tibetan Calendar: Month of the Earth Tiger</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Sun" size={16} className="text-primary" />
            <span>Auspicious days marked</span>
          </div>
        </div>
      </div>
      {/* Calendar Content */}
      <div className="p-6">
        {viewMode === 'month' ? (
          <>
            {/* Days of Week Header */}
            <div className="grid grid-cols-7 gap-1 mb-4">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']?.map((day) => (
                <div key={day} className="p-2 text-center text-sm font-medium text-muted-foreground">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1">
              {days?.map((date, index) => {
                const dayFestivals = getFestivalsForDate(date);
                const hasEvents = dayFestivals?.length > 0;
                
                return (
                  <div key={index} className="min-h-[80px] p-1">
                    {date && (
                      <button
                        onClick={() => onDateSelect(date)}
                        className={`w-full h-full p-2 rounded-lg text-left monastery-transition hover:bg-muted ${
                          isSelected(date)
                            ? 'bg-primary text-primary-foreground'
                            : isToday(date)
                            ? 'bg-accent/20 text-accent border border-accent/30'
                            : hasEvents
                            ? 'bg-secondary/10 hover:bg-secondary/20' :'hover:bg-muted'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className={`text-sm font-medium ${
                            isSelected(date) ? 'text-primary-foreground' : 'text-card-foreground'
                          }`}>
                            {date?.getDate()}
                          </span>
                          {hasEvents && (
                            <div className={`w-2 h-2 rounded-full ${
                              isSelected(date) ? 'bg-primary-foreground' : 'bg-accent'
                            }`} />
                          )}
                        </div>
                        
                        {hasEvents && (
                          <div className="space-y-1">
                            {dayFestivals?.slice(0, 2)?.map((festival, festIndex) => (
                              <div
                                key={festIndex}
                                className={`text-xs px-1 py-0.5 rounded truncate ${
                                  isSelected(date)
                                    ? 'bg-primary-foreground/20 text-primary-foreground'
                                    : festival?.significance === 'Major' ?'bg-accent/20 text-accent' :'bg-primary/20 text-primary'
                                }`}
                              >
                                {festival?.name}
                              </div>
                            ))}
                            {dayFestivals?.length > 2 && (
                              <div className={`text-xs ${
                                isSelected(date) ? 'text-primary-foreground/70' : 'text-muted-foreground'
                              }`}>
                                +{dayFestivals?.length - 2} more
                              </div>
                            )}
                          </div>
                        )}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          /* List View */
          (<div className="space-y-4">
            {festivals?.filter(festival => {
                const festivalDate = new Date(festival.date);
                return festivalDate?.getMonth() === currentMonth?.getMonth() &&
                       festivalDate?.getFullYear() === currentMonth?.getFullYear();
              })?.sort((a, b) => new Date(a.date) - new Date(b.date))?.map((festival, index) => (
                <div
                  key={index}
                  onClick={() => onDateSelect(new Date(festival.date))}
                  className="flex items-center space-x-4 p-4 rounded-lg border border-border hover:bg-muted monastery-transition cursor-pointer"
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary/20 rounded-lg flex flex-col items-center justify-center">
                      <span className="text-xs text-primary font-medium">
                        {new Date(festival.date)?.toLocaleDateString('en-US', { month: 'short' })}
                      </span>
                      <span className="text-sm font-semibold text-primary">
                        {new Date(festival.date)?.getDate()}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-card-foreground truncate">
                      {festival?.name}
                    </h4>
                    <p className="text-sm text-muted-foreground truncate">
                      {festival?.tibetanName}
                    </p>
                    <div className="flex items-center space-x-4 mt-1">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        festival?.significance === 'Major' ?'bg-accent/20 text-accent' :'bg-primary/20 text-primary'
                      }`}>
                        {festival?.significance}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {festival?.monasteries?.length} monasteries
                      </span>
                    </div>
                  </div>
                  
                  <Icon name="ChevronRight" size={16} className="text-muted-foreground" />
                </div>
              ))}
          </div>)
        )}
      </div>
    </div>
  );
};

export default CalendarView;