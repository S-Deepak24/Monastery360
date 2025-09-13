import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CulturalCalendar = () => {
  const [selectedMonth, setSelectedMonth] = useState('January');

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const events = {
    January: [
      {
        id: 1,
        name: "Chaam Dance Festival",
        monastery: "Pemayangtse Monastery",
        date: "Jan 8-10, 2025",
        time: "9:00 AM - 5:00 PM",
        type: "Festival",
        description: "Sacred mask dances performed by monks to ward off evil spirits and bring prosperity for the new year.",
        participationLevel: "Observer",
        culturalSignificance: "High",
        expectedAttendees: "500-800",
        guidelines: [
          "Maintain respectful silence during ceremonies",
          "Photography allowed in designated areas only",
          "Traditional dress appreciated but not required"
        ]
      },
      {
        id: 2,
        name: "Winter Meditation Retreat",
        monastery: "Tashiding Monastery",
        date: "Jan 15-22, 2025",
        time: "5:30 AM - 8:00 PM",
        type: "Retreat",
        description: "Seven-day silent meditation retreat focusing on mindfulness and inner peace practices.",
        participationLevel: "Active Participant",
        culturalSignificance: "Medium",
        expectedAttendees: "20-30",
        guidelines: [
          "Pre-registration required",
          "Vegetarian meals provided",
          "Noble silence maintained throughout"
        ]
      }
    ],
    February: [
      {
        id: 3,
        name: "Losar - Tibetan New Year",
        monastery: "Rumtek Monastery",
        date: "Feb 12-14, 2025",
        time: "6:00 AM - 10:00 PM",
        type: "Festival",
        description: "The most important Tibetan festival celebrating the new year with elaborate ceremonies and cultural performances.",
        participationLevel: "Observer & Participant",
        culturalSignificance: "Very High",
        expectedAttendees: "1000+",
        guidelines: [
          "Arrive early for better viewing positions",
          "Respect photography restrictions",
          "Participate in community feast if invited"
        ]
      },
      {
        id: 4,
        name: "Butter Sculpture Exhibition",
        monastery: "Enchey Monastery",
        date: "Feb 20-25, 2025",
        time: "10:00 AM - 6:00 PM",
        type: "Exhibition",
        description: "Intricate butter sculptures created by monks depicting Buddhist deities and sacred symbols.",
        participationLevel: "Observer",
        culturalSignificance: "High",
        expectedAttendees: "200-400",
        guidelines: [
          "Maintain cool temperature for sculptures",
          "No touching of artworks",
          "Guided tours available hourly"
        ]
      }
    ],
    March: [
      {
        id: 5,
        name: "Spring Blessing Ceremony",
        monastery: "Dubdi Monastery",
        date: "Mar 5-7, 2025",
        time: "7:00 AM - 12:00 PM",
        type: "Ceremony",
        description: "Traditional blessing ceremony to welcome spring and ensure good harvests for the community.",
        participationLevel: "Observer",
        culturalSignificance: "Medium",
        expectedAttendees: "100-200",
        guidelines: [
          "Early morning arrival recommended",
          "Bring offerings of flowers or fruits",
          "Comfortable walking shoes required"
        ]
      }
    ]
  };

  const currentEvents = events?.[selectedMonth] || [];

  const getEventTypeColor = (type) => {
    switch (type) {
      case 'Festival': return 'bg-accent/10 text-accent border-accent/20';
      case 'Retreat': return 'bg-primary/10 text-primary border-primary/20';
      case 'Ceremony': return 'bg-secondary/10 text-secondary border-secondary/20';
      case 'Exhibition': return 'bg-success/10 text-success border-success/20';
      default: return 'bg-muted/10 text-muted-foreground border-muted/20';
    }
  };

  const getSignificanceColor = (significance) => {
    switch (significance) {
      case 'Very High': return 'text-accent';
      case 'High': return 'text-primary';
      case 'Medium': return 'text-secondary';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Icon name="Calendar" size={32} className="text-primary" />
            <h2 className="font-heading text-4xl font-bold text-foreground">
              Live Cultural Calendar
            </h2>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experience Sikkim's living traditions through authentic festivals and ceremonies. 
            Each event offers respectful participation guidelines and deep cultural context.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Month Selector */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-xl p-6 monastery-shadow sticky top-24">
              <h3 className="font-heading text-lg font-semibold text-card-foreground mb-4">
                Select Month
              </h3>
              <div className="space-y-2">
                {months?.map((month) => (
                  <button
                    key={month}
                    onClick={() => setSelectedMonth(month)}
                    className={`w-full text-left px-4 py-3 rounded-lg monastery-transition ${
                      selectedMonth === month
                        ? 'bg-primary text-primary-foreground'
                        : 'text-card-foreground hover:bg-muted'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{month}</span>
                      {events?.[month] && (
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          selectedMonth === month
                            ? 'bg-primary-foreground/20 text-primary-foreground'
                            : 'bg-primary/10 text-primary'
                        }`}>
                          {events?.[month]?.length}
                        </span>
                      )}
                    </div>
                  </button>
                ))}
              </div>

              {/* Quick Stats */}
              <div className="mt-6 pt-6 border-t border-border">
                <h4 className="font-medium text-card-foreground mb-3">This Year</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Events</span>
                    <span className="font-medium text-card-foreground">24</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Festivals</span>
                    <span className="font-medium text-accent">12</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Retreats</span>
                    <span className="font-medium text-primary">8</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Ceremonies</span>
                    <span className="font-medium text-secondary">4</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Events List */}
          <div className="lg:col-span-3">
            <div className="mb-6">
              <h3 className="font-heading text-2xl font-semibold text-foreground mb-2">
                {selectedMonth} 2025 Events
              </h3>
              <p className="text-muted-foreground">
                {currentEvents?.length > 0 
                  ? `${currentEvents?.length} sacred events and ceremonies this month`
                  : 'No scheduled events for this month. Check back for updates.'
                }
              </p>
            </div>

            {currentEvents?.length > 0 ? (
              <div className="space-y-6">
                {currentEvents?.map((event) => (
                  <div
                    key={event?.id}
                    className="bg-card rounded-xl p-6 monastery-shadow hover-elevation monastery-transition"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-4">
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h4 className="font-heading text-xl font-semibold text-card-foreground mb-1">
                              {event?.name}
                            </h4>
                            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                              <Icon name="MapPin" size={14} />
                              <span>{event?.monastery}</span>
                            </div>
                          </div>
                          <div className={`px-3 py-1 rounded-full text-xs font-medium border ${getEventTypeColor(event?.type)}`}>
                            {event?.type}
                          </div>
                        </div>

                        <p className="text-muted-foreground mb-4">
                          {event?.description}
                        </p>

                        <div className="grid md:grid-cols-2 gap-4 mb-4">
                          <div className="space-y-2">
                            <div className="flex items-center space-x-3">
                              <Icon name="Calendar" size={16} className="text-primary" />
                              <div>
                                <div className="text-sm font-medium text-card-foreground">Date</div>
                                <div className="text-xs text-muted-foreground">{event?.date}</div>
                              </div>
                            </div>
                            <div className="flex items-center space-x-3">
                              <Icon name="Clock" size={16} className="text-primary" />
                              <div>
                                <div className="text-sm font-medium text-card-foreground">Time</div>
                                <div className="text-xs text-muted-foreground">{event?.time}</div>
                              </div>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center space-x-3">
                              <Icon name="Users" size={16} className="text-primary" />
                              <div>
                                <div className="text-sm font-medium text-card-foreground">Expected Attendees</div>
                                <div className="text-xs text-muted-foreground">{event?.expectedAttendees}</div>
                              </div>
                            </div>
                            <div className="flex items-center space-x-3">
                              <Icon name="Star" size={16} className="text-primary" />
                              <div>
                                <div className="text-sm font-medium text-card-foreground">Cultural Significance</div>
                                <div className={`text-xs font-medium ${getSignificanceColor(event?.culturalSignificance)}`}>
                                  {event?.culturalSignificance}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Participation Guidelines */}
                        <div className="bg-muted/30 rounded-lg p-4">
                          <div className="flex items-center space-x-2 mb-3">
                            <Icon name="Info" size={16} className="text-primary" />
                            <h5 className="font-medium text-card-foreground">Respectful Participation Guidelines</h5>
                          </div>
                          <div className="space-y-1">
                            {event?.guidelines?.map((guideline, index) => (
                              <div key={index} className="flex items-start space-x-2">
                                <Icon name="Check" size={12} className="text-success mt-1 flex-shrink-0" />
                                <span className="text-xs text-muted-foreground">{guideline}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <Button 
                        variant="default" 
                        className="flex-1"
                        iconName="Calendar"
                        iconPosition="left"
                      >
                        Add to Calendar
                      </Button>
                      <Button 
                        variant="outline"
                        iconName="MapPin"
                        iconPosition="left"
                      >
                        Get Directions
                      </Button>
                      <Button 
                        variant="outline"
                        iconName="Share"
                        iconPosition="left"
                      >
                        Share Event
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-card rounded-xl p-12 monastery-shadow text-center">
                <Icon name="Calendar" size={64} className="text-muted-foreground mx-auto mb-4" />
                <h3 className="font-heading text-xl font-semibold text-card-foreground mb-2">
                  No Events Scheduled
                </h3>
                <p className="text-muted-foreground mb-6">
                  This month doesn't have any scheduled events yet. 
                  Check back soon or explore other months for upcoming celebrations.
                </p>
                <Button 
                  variant="outline"
                  iconName="Bell"
                  iconPosition="left"
                >
                  Notify Me of Updates
                </Button>
              </div>
            )}

            {/* View Full Calendar CTA */}
            <div className="text-center mt-8">
              <Link to="/cultural-calendar">
                <Button 
                  variant="outline" 
                  className="px-8 py-3"
                  iconName="ArrowRight"
                  iconPosition="right"
                >
                  View Complete Cultural Calendar
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CulturalCalendar;