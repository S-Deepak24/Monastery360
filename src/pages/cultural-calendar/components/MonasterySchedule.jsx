import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MonasterySchedule = ({ monastery, onViewSchedule }) => {
  const [selectedDay, setSelectedDay] = useState('today');

  const getDaySchedule = (day) => {
    const schedules = {
      today: [
        { time: '05:00', activity: 'Morning Prayers', type: 'prayer', open: true },
        { time: '07:00', activity: 'Meditation Session', type: 'meditation', open: true },
        { time: '09:00', activity: 'Breakfast & Community Time', type: 'community', open: false },
        { time: '11:00', activity: 'Teaching Session', type: 'teaching', open: true },
        { time: '13:00', activity: 'Lunch & Rest', type: 'community', open: false },
        { time: '15:00', activity: 'Study Period', type: 'study', open: false },
        { time: '17:00', activity: 'Evening Prayers', type: 'prayer', open: true },
        { time: '19:00', activity: 'Dinner', type: 'community', open: false },
        { time: '20:30', activity: 'Night Meditation', type: 'meditation', open: true }
      ],
      tomorrow: [
        { time: '05:00', activity: 'Morning Prayers', type: 'prayer', open: true },
        { time: '07:00', activity: 'Meditation Session', type: 'meditation', open: true },
        { time: '09:00', activity: 'Special Teaching by Lama', type: 'teaching', open: true },
        { time: '11:00', activity: 'Community Service', type: 'community', open: true },
        { time: '13:00', activity: 'Lunch & Rest', type: 'community', open: false },
        { time: '15:00', activity: 'Manuscript Study', type: 'study', open: false },
        { time: '17:00', activity: 'Evening Prayers', type: 'prayer', open: true },
        { time: '19:00', activity: 'Dinner', type: 'community', open: false }
      ]
    };
    return schedules?.[day] || schedules?.today;
  };

  const getActivityIcon = (type) => {
    const icons = {
      prayer: 'Heart',
      meditation: 'Circle',
      teaching: 'BookOpen',
      study: 'GraduationCap',
      community: 'Users'
    };
    return icons?.[type] || 'Clock';
  };

  const getActivityColor = (type) => {
    const colors = {
      prayer: 'text-accent',
      meditation: 'text-primary',
      teaching: 'text-secondary',
      study: 'text-muted-foreground',
      community: 'text-foreground'
    };
    return colors?.[type] || 'text-muted-foreground';
  };

  const schedule = getDaySchedule(selectedDay);

  return (
    <div className="bg-card border border-border rounded-lg monastery-shadow p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-heading text-lg font-semibold text-card-foreground">
            {monastery?.name}
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Daily Schedule & Activities
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onViewSchedule(monastery)}
          iconName="ExternalLink"
          iconPosition="right"
        >
          Full Schedule
        </Button>
      </div>
      {/* Day Selector */}
      <div className="flex space-x-2 mb-6">
        {[
          { key: 'today', label: 'Today' },
          { key: 'tomorrow', label: 'Tomorrow' }
        ]?.map((day) => (
          <button
            key={day?.key}
            onClick={() => setSelectedDay(day?.key)}
            className={`px-4 py-2 rounded-md text-sm font-medium monastery-transition ${
              selectedDay === day?.key
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            {day?.label}
          </button>
        ))}
      </div>
      {/* Schedule List */}
      <div className="space-y-3">
        {schedule?.map((item, index) => (
          <div
            key={index}
            className={`flex items-center space-x-4 p-3 rounded-lg monastery-transition ${
              item?.open 
                ? 'bg-primary/5 border border-primary/20 hover:bg-primary/10' :'bg-muted/30 hover:bg-muted/50'
            }`}
          >
            <div className="flex-shrink-0">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                item?.open ? 'bg-primary/20' : 'bg-muted'
              }`}>
                <Icon 
                  name={getActivityIcon(item?.type)} 
                  size={16} 
                  className={item?.open ? 'text-primary' : 'text-muted-foreground'}
                />
              </div>
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h4 className={`font-medium ${
                  item?.open ? 'text-card-foreground' : 'text-muted-foreground'
                }`}>
                  {item?.activity}
                </h4>
                <span className={`text-sm font-mono ${
                  item?.open ? 'text-primary' : 'text-muted-foreground'
                }`}>
                  {item?.time}
                </span>
              </div>
              <div className="flex items-center mt-1">
                {item?.open ? (
                  <div className="flex items-center space-x-2">
                    <Icon name="Users" size={12} className="text-success" />
                    <span className="text-xs text-success font-medium">
                      Open to Visitors
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <Icon name="Lock" size={12} className="text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">
                      Private Activity
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Footer Info */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-2 text-muted-foreground">
            <Icon name="Info" size={14} />
            <span>Times may vary during festivals</span>
          </div>
          <div className="flex items-center space-x-2 text-primary">
            <Icon name="Phone" size={14} />
            <span>Contact for details</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MonasterySchedule;