import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/AppIcon';

import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import FestivalCard from './components/FestivalCard';
import MonasterySchedule from './components/MonasterySchedule';
import FestivalPreparation from './components/FestivalPreparation';
import CalendarView from './components/CalendarView';

const CulturalCalendar = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [activeView, setActiveView] = useState('calendar'); // calendar, festivals, schedules
  const [selectedFestival, setSelectedFestival] = useState(null);
  const [showPreparation, setShowPreparation] = useState(false);
  const [notifications, setNotifications] = useState([]);

  // Mock festival data
  const festivals = [
    {
      id: 1,
      name: "Losar - Tibetan New Year",
      tibetanName: "ལོ་གསར་",
      date: "2025-02-28",
      duration: "15 days",
      significance: "Major",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
      description: `The most important festival in the Tibetan calendar, marking the beginning of the new year with prayers, traditional foods, and community celebrations.`,
      significance_description: `Losar represents renewal, purification, and the triumph of good over evil. It's a time for families to reunite, monasteries to perform special prayers, and communities to strengthen their bonds through shared traditions.`,
      monasteries: ["Rumtek Monastery", "Pemayangtse Monastery", "Tashiding Monastery", "Enchey Monastery"],
      visitor_guidelines: [
        "Dress modestly in traditional or conservative clothing",
        "Participate respectfully in community prayers and offerings",
        "Bring white khata scarves as traditional greetings",
        "Avoid loud conversations during ceremonial moments",
        "Photography permitted in designated areas only"
      ]
    },
    {
      id: 2,
      name: "Saga Dawa",
      tibetanName: "ས་ག་ཟླ་བ་",
      date: "2025-05-12",
      duration: "1 month",
      significance: "Major",
      image: "https://images.unsplash.com/photo-1544967882-6abec37be0c4?w=800&h=600&fit=crop",
      description: `Sacred month commemorating Buddha's birth, enlightenment, and parinirvana. Pilgrims circumambulate holy sites and perform merit-making activities.`,
      significance_description: `Saga Dawa is considered the most auspicious month in Buddhism, when the effects of positive and negative actions are multiplied. Devotees engage in intensive spiritual practices, charitable giving, and pilgrimage.`,
      monasteries: ["Tashiding Monastery", "Dubdi Monastery", "Pemayangtse Monastery"],
      visitor_guidelines: [
        "Join morning circumambulation walks around monasteries",
        "Maintain vegetarian diet during your visit",
        "Participate in butter lamp offerings",
        "Respect the increased spiritual intensity of the period",
        "Follow local customs for merit-making activities"
      ]
    },
    {
      id: 3,
      name: "Pang Lhabsol",
      tibetanName: "སྤང་ལྷ་བསོལ་",
      date: "2025-08-15",
      duration: "3 days",
      significance: "Important",
      image: "https://images.pexels.com/photos/6207778/pexels-photo-6207778.jpeg?w=800&h=600&fit=crop",
      description: `Unique to Sikkim, this festival honors Mount Khangchendzonga as the guardian deity, featuring traditional Cham dances and warrior ceremonies.`,
      significance_description: `Pang Lhabsol celebrates the treaty between the Lepchas and Bhutias, with Mount Khangchendzonga as witness. The festival showcases Sikkim's unique cultural synthesis and spiritual relationship with the Himalayas.`,
      monasteries: ["Tsuklakhang Palace", "Enchey Monastery", "Royal Palace Grounds"],
      visitor_guidelines: [
        "Witness traditional Cham mask dances",
        "Respect the sacred nature of Mount Khangchendzonga",
        "Learn about Lepcha and Bhutia cultural traditions",
        "Participate in community feast preparations",
        "Understand the historical significance of the treaty"
      ]
    },
    {
      id: 4,
      name: "Drupka Teshi",
      tibetanName: "འབྲུག་པ་ཚེས་བཞི་",
      date: "2025-07-20",
      duration: "1 day",
      significance: "Important",
      image: "https://images.pixabay.com/photo/2018/03/22/02/37/buddha-3248955_1280.jpg?w=800&h=600&fit=crop",
      description: `Celebrates Buddha's first teaching at Sarnath, marking the beginning of the Buddhist dharma transmission with special prayers and teachings.`,
      significance_description: `Drupka Teshi commemorates the turning of the first wheel of dharma, when Buddha shared the Four Noble Truths and the Eightfold Path. It's a day for deepening understanding of Buddhist philosophy.`,
      monasteries: ["Rumtek Monastery", "Pemayangtse Monastery", "Tashiding Monastery"],
      visitor_guidelines: [
        "Attend special dharma teaching sessions",
        "Participate in group meditation practices",
        "Engage in philosophical discussions with monks",
        "Maintain silence during prayer sessions",
        "Bring notebooks for teaching notes"
      ]
    },
    {
      id: 5,
      name: "Lhabab Duchen",
      tibetanName: "ལྷ་བབས་དུས་ཆེན་",
      date: "2025-11-08",
      duration: "1 day",
      significance: "Major",
      image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=800&h=600&fit=crop",
      description: `Commemorates Buddha's descent from heaven after teaching his mother dharma, celebrated with elaborate butter lamp offerings and prayers.`,
      significance_description: `Lhabab Duchen marks Buddha's return to earth after spending a rainy season in heaven teaching his deceased mother. The festival emphasizes filial devotion and the importance of sharing dharma with all beings.`,
      monasteries: ["Enchey Monastery", "Rumtek Monastery", "Pemayangtse Monastery"],
      visitor_guidelines: [
        "Participate in butter lamp lighting ceremonies",
        "Offer prayers for deceased family members",
        "Join community processions with prayer flags",
        "Learn about the significance of filial piety in Buddhism",
        "Contribute to monastery meal offerings"
      ]
    }
  ];

  // Mock monastery schedules
  const monasterySchedules = [
    {
      id: 1,
      name: "Rumtek Monastery",
      location: "East Sikkim",
      established: "1966",
      tradition: "Kagyu"
    },
    {
      id: 2,
      name: "Pemayangtse Monastery",
      location: "West Sikkim",
      established: "1705",
      tradition: "Nyingma"
    },
    {
      id: 3,
      name: "Enchey Monastery",
      location: "Gangtok",
      established: "1909",
      tradition: "Nyingma"
    }
  ];

  useEffect(() => {
    // Simulate loading notifications for upcoming festivals
    const upcomingFestivals = festivals?.filter(festival => {
      const festivalDate = new Date(festival.date);
      const today = new Date();
      const daysUntil = Math.ceil((festivalDate - today) / (1000 * 60 * 60 * 24));
      return daysUntil > 0 && daysUntil <= 30;
    });

    setNotifications(upcomingFestivals?.map(festival => ({
      id: festival?.id,
      message: `${festival?.name} is coming up in ${Math.ceil((new Date(festival.date) - new Date()) / (1000 * 60 * 60 * 24))} days`,
      type: 'festival',
      festival: festival
    })));
  }, []);

  const handleViewDetails = (festival) => {
    setSelectedFestival(festival);
  };

  const handleAddToCalendar = (festival) => {
    // Simulate adding to calendar
    const calendarEvent = {
      title: festival?.name,
      start: festival?.date,
      description: festival?.description,
      location: festival?.monasteries?.[0]
    };
    
    // Create calendar URL (Google Calendar example)
    const startDate = new Date(festival.date)?.toISOString()?.replace(/[-:]/g, '')?.split('.')?.[0] + 'Z';
    const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(calendarEvent?.title)}&dates=${startDate}/${startDate}&details=${encodeURIComponent(calendarEvent?.description)}&location=${encodeURIComponent(calendarEvent?.location)}`;
    
    window.open(calendarUrl, '_blank');
  };

  const handleDateSelect = (date) => {
    setSelectedDate(date);
  };

  const handleViewSchedule = (monastery) => {
    // Navigate to detailed monastery schedule
    console.log('View full schedule for:', monastery?.name);
  };

  const getUpcomingFestivals = () => {
    const today = new Date();
    return festivals?.filter(festival => new Date(festival.date) >= today)?.sort((a, b) => new Date(a.date) - new Date(b.date))?.slice(0, 3);
  };

  const getCurrentMonthFestivals = () => {
    const currentMonth = new Date()?.getMonth();
    const currentYear = new Date()?.getFullYear();
    return festivals?.filter(festival => {
      const festivalDate = new Date(festival.date);
      return festivalDate?.getMonth() === currentMonth && festivalDate?.getFullYear() === currentYear;
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative py-20 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1920&h=1080&fit=crop')] bg-cover bg-center opacity-5"></div>
          <div className="relative max-w-7xl mx-auto px-6">
            <div className="text-center max-w-4xl mx-auto">
              <div className="flex items-center justify-center space-x-3 mb-6">
                <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center">
                  <Icon name="Calendar" size={32} className="text-accent" />
                </div>
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                  <Icon name="Mountain" size={32} className="text-primary" />
                </div>
                <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center">
                  <Icon name="Heart" size={32} className="text-secondary" />
                </div>
              </div>
              
              <h1 className="font-heading text-5xl md:text-6xl font-bold text-foreground mb-6">
                Sacred Cultural Calendar
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Journey through Sikkim's living spiritual traditions. Discover ancient festivals, 
                monastery celebrations, and sacred observances that connect heaven and earth 
                in the heart of the Himalayas.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                <Button
                  variant="default"
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground"
                  iconName="Calendar"
                  iconPosition="left"
                >
                  Explore Festival Calendar
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  iconName="Bell"
                  iconPosition="left"
                >
                  Get Festival Notifications
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation Tabs */}
        <section className="sticky top-16 z-40 bg-background/95 backdrop-blur-sm border-b border-border">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center justify-between py-4">
              <nav className="flex space-x-1">
                {[
                  { key: 'calendar', label: 'Calendar View', icon: 'Calendar' },
                  { key: 'festivals', label: 'Festival Guide', icon: 'Star' },
                  { key: 'schedules', label: 'Monastery Schedules', icon: 'Clock' }
                ]?.map((tab) => (
                  <button
                    key={tab?.key}
                    onClick={() => setActiveView(tab?.key)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg monastery-transition ${
                      activeView === tab?.key
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }`}
                  >
                    <Icon name={tab?.icon} size={16} />
                    <span className="font-medium">{tab?.label}</span>
                  </button>
                ))}
              </nav>
              
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowPreparation(true)}
                  iconName="BookOpen"
                  iconPosition="left"
                >
                  Preparation Guide
                </Button>
                <div className="relative">
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="Bell"
                  />
                  {notifications?.length > 0 && (
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-accent-foreground text-xs rounded-full flex items-center justify-center">
                      {notifications?.length}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-6">
            {activeView === 'calendar' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <CalendarView
                    festivals={festivals}
                    onDateSelect={handleDateSelect}
                    selectedDate={selectedDate}
                  />
                </div>
                
                <div className="space-y-6">
                  {/* Upcoming Festivals */}
                  <div className="bg-card border border-border rounded-lg monastery-shadow p-6">
                    <h3 className="font-heading text-lg font-semibold text-card-foreground mb-4">
                      Upcoming Festivals
                    </h3>
                    <div className="space-y-4">
                      {getUpcomingFestivals()?.map((festival) => (
                        <div
                          key={festival?.id}
                          className="flex items-center space-x-3 p-3 rounded-lg border border-border hover:bg-muted monastery-transition cursor-pointer"
                          onClick={() => handleViewDetails(festival)}
                        >
                          <div className="w-12 h-12 bg-primary/20 rounded-lg flex flex-col items-center justify-center">
                            <span className="text-xs text-primary font-medium">
                              {new Date(festival.date)?.toLocaleDateString('en-US', { month: 'short' })}
                            </span>
                            <span className="text-sm font-semibold text-primary">
                              {new Date(festival.date)?.getDate()}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-card-foreground truncate">
                              {festival?.name}
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              {Math.ceil((new Date(festival.date) - new Date()) / (1000 * 60 * 60 * 24))} days away
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="bg-card border border-border rounded-lg monastery-shadow p-6">
                    <h3 className="font-heading text-lg font-semibold text-card-foreground mb-4">
                      Quick Actions
                    </h3>
                    <div className="space-y-3">
                      <Button
                        variant="outline"
                        fullWidth
                        iconName="Download"
                        iconPosition="left"
                      >
                        Download Calendar
                      </Button>
                      <Button
                        variant="outline"
                        fullWidth
                        iconName="Share"
                        iconPosition="left"
                      >
                        Share Festival
                      </Button>
                      <Button
                        variant="outline"
                        fullWidth
                        iconName="MapPin"
                        iconPosition="left"
                      >
                        Plan Pilgrimage
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeView === 'festivals' && (
              <div className="space-y-8">
                <div className="text-center max-w-3xl mx-auto">
                  <h2 className="font-heading text-3xl font-semibold text-foreground mb-4">
                    Sacred Festival Guide
                  </h2>
                  <p className="text-muted-foreground">
                    Immerse yourself in the rich tapestry of Sikkimese Buddhist traditions. 
                    Each festival is a doorway to ancient wisdom and community celebration.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {festivals?.map((festival) => (
                    <FestivalCard
                      key={festival?.id}
                      festival={festival}
                      onViewDetails={handleViewDetails}
                      onAddToCalendar={handleAddToCalendar}
                    />
                  ))}
                </div>
              </div>
            )}

            {activeView === 'schedules' && (
              <div className="space-y-8">
                <div className="text-center max-w-3xl mx-auto">
                  <h2 className="font-heading text-3xl font-semibold text-foreground mb-4">
                    Monastery Daily Schedules
                  </h2>
                  <p className="text-muted-foreground">
                    Discover the rhythm of monastic life. Join daily prayers, meditation sessions, 
                    and teachings that have continued for centuries.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {monasterySchedules?.map((monastery) => (
                    <MonasterySchedule
                      key={monastery?.id}
                      monastery={monastery}
                      onViewSchedule={handleViewSchedule}
                    />
                  ))}
                </div>

                {/* Additional Schedule Info */}
                <div className="bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20 rounded-lg p-8">
                  <div className="max-w-4xl mx-auto text-center">
                    <Icon name="Clock" size={48} className="text-primary mx-auto mb-4" />
                    <h3 className="font-heading text-2xl font-semibold text-foreground mb-4">
                      Living by Sacred Time
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      Monastery schedules follow ancient rhythms aligned with natural cycles. 
                      Early morning prayers welcome the dawn, while evening sessions honor the transition to night. 
                      Visitors are welcome to participate in open sessions, experiencing the contemplative 
                      pace that has guided spiritual seekers for generations.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4">
                      <Button
                        variant="default"
                        iconName="MapPin"
                        iconPosition="left"
                      >
                        Find Nearby Monasteries
                      </Button>
                      <Button
                        variant="outline"
                        iconName="Phone"
                        iconPosition="left"
                      >
                        Contact for Visits
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Cultural Insights Section */}
        <section className="py-16 bg-gradient-to-br from-secondary/5 to-primary/5">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="font-heading text-3xl font-semibold text-foreground mb-4">
                Cultural Insights & Wisdom
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Deepen your understanding of Sikkimese Buddhist culture through authentic 
                perspectives from local communities and spiritual teachers.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Tibetan Calendar */}
              <div className="bg-card border border-border rounded-lg monastery-shadow p-6">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4">
                  <Icon name="Moon" size={24} className="text-accent" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-card-foreground mb-3">
                  Tibetan Lunar Calendar
                </h3>
                <p className="text-muted-foreground mb-4">
                  Understanding the lunar-based calendar system that governs festival dates, 
                  auspicious days, and spiritual practices in Himalayan Buddhism.
                </p>
                <Button variant="outline" size="sm" iconName="ArrowRight" iconPosition="right">
                  Learn More
                </Button>
              </div>

              {/* Festival Symbolism */}
              <div className="bg-card border border-border rounded-lg monastery-shadow p-6">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                  <Icon name="Star" size={24} className="text-primary" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-card-foreground mb-3">
                  Sacred Symbolism
                </h3>
                <p className="text-muted-foreground mb-4">
                  Discover the deep meanings behind ritual objects, ceremonial dances, 
                  and traditional offerings used in Sikkimese festivals.
                </p>
                <Button variant="outline" size="sm" iconName="ArrowRight" iconPosition="right">
                  Explore Symbols
                </Button>
              </div>

              {/* Community Voices */}
              <div className="bg-card border border-border rounded-lg monastery-shadow p-6">
                <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-4">
                  <Icon name="Users" size={24} className="text-secondary" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-card-foreground mb-3">
                  Community Stories
                </h3>
                <p className="text-muted-foreground mb-4">
                  Listen to personal accounts from Sikkimese families, monks, and cultural 
                  keepers about the evolution and significance of their traditions.
                </p>
                <Button variant="outline" size="sm" iconName="ArrowRight" iconPosition="right">
                  Read Stories
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-gradient-to-r from-accent/10 to-primary/10">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="font-heading text-3xl font-semibold text-foreground mb-6">
              Begin Your Sacred Journey
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Let the rhythm of ancient festivals guide your exploration of Sikkim's 
              spiritual landscape. Every celebration is an invitation to deeper understanding.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Link to="/pilgrimage-planner">
                <Button
                  variant="default"
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground"
                  iconName="MapPin"
                  iconPosition="left"
                >
                  Plan Your Pilgrimage
                </Button>
              </Link>
              <Link to="/monastery-explorer">
                <Button
                  variant="outline"
                  size="lg"
                  iconName="Mountain"
                  iconPosition="left"
                >
                  Explore Monasteries
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      {/* Festival Preparation Modal */}
      {showPreparation && selectedFestival && (
        <FestivalPreparation
          festival={selectedFestival}
          onClose={() => setShowPreparation(false)}
        />
      )}
      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <Icon name="Calendar" size={20} className="text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-card-foreground">Cultural Calendar</h3>
                  <p className="text-sm text-muted-foreground">Sacred Time, Sacred Space</p>
                </div>
              </div>
              <p className="text-muted-foreground mb-4">
                Preserving and sharing the living traditions of Sikkim's Buddhist heritage 
                through mindful cultural exploration and respectful participation.
              </p>
              <div className="flex space-x-4">
                <Button variant="ghost" size="sm" iconName="Facebook" />
                <Button variant="ghost" size="sm" iconName="Twitter" />
                <Button variant="ghost" size="sm" iconName="Instagram" />
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-card-foreground mb-4">Quick Links</h4>
              <div className="space-y-2">
                <Link to="/monastery-explorer" className="block text-muted-foreground hover:text-foreground monastery-transition">
                  Monastery Explorer
                </Link>
                <Link to="/virtual-sanctuary" className="block text-muted-foreground hover:text-foreground monastery-transition">
                  Virtual Tours
                </Link>
                <Link to="/wisdom-archive" className="block text-muted-foreground hover:text-foreground monastery-transition">
                  Wisdom Archive
                </Link>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-card-foreground mb-4">Resources</h4>
              <div className="space-y-2">
                <a href="#" className="block text-muted-foreground hover:text-foreground monastery-transition">
                  Festival Guidelines
                </a>
                <a href="#" className="block text-muted-foreground hover:text-foreground monastery-transition">
                  Cultural Etiquette
                </a>
                <a href="#" className="block text-muted-foreground hover:text-foreground monastery-transition">
                  Language Guide
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; {new Date()?.getFullYear()} Monastery360. Preserving sacred traditions with reverence and respect.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CulturalCalendar;