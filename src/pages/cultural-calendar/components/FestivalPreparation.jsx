import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FestivalPreparation = ({ festival, onClose }) => {
  const [activeTab, setActiveTab] = useState('dress');

  const preparationGuides = {
    dress: {
      title: 'Traditional Dress Code',
      icon: 'Shirt',
      content: [
        {
          category: 'For Men',
          items: [
            'Chuba (traditional Tibetan robe) - preferred but not mandatory',
            'Clean, modest clothing covering shoulders and knees',
            'Avoid bright colors during solemn ceremonies',
            'Remove hats and caps inside monastery halls',
            'Comfortable walking shoes (you may need to remove them)'
          ]
        },
        {
          category: 'For Women',
          items: [
            'Chuba or modest traditional dress - highly appreciated',
            'Long sleeves and full-length pants/skirts required',
            'Head covering may be required in certain areas',
            'Avoid revealing clothing and bright makeup',
            'Comfortable, easily removable footwear'
          ]
        }
      ]
    },
    gifts: {
      title: 'Gift-Giving Customs',
      icon: 'Gift',
      content: [
        {
          category: 'Appropriate Offerings',
          items: [
            'White khata (ceremonial scarf) - most traditional',
            'Incense sticks or butter lamps for prayers',
            'Fresh fruits, especially apples and oranges',
            'Small monetary donations in odd numbers',
            'Books on Buddhist philosophy or meditation'
          ]
        },
        {
          category: 'Gift Presentation',
          items: [
            'Present gifts with both hands and slight bow',
            'Approach altar or lama with reverent posture',
            'Wait for guidance from monastery attendants',
            'Never point feet toward sacred objects',
            'Maintain quiet, respectful demeanor'
          ]
        }
      ]
    },
    behavior: {
      title: 'Behavioral Guidelines',
      icon: 'Users',
      content: [
        {
          category: 'During Ceremonies',
          items: [
            'Maintain complete silence during prayers',
            'Follow the lead of local practitioners',
            'Sit cross-legged or kneel respectfully',
            'Keep hands visible and avoid pointing',
            'Turn off all electronic devices'
          ]
        },
        {
          category: 'Photography Ethics',
          items: [
            'Ask permission before photographing people',
            'No flash photography during ceremonies',
            'Respect "no photography" signs and areas',
            'Avoid photographing sacred statues directly',
            'Share photos respectfully on social media'
          ]
        }
      ]
    },
    language: {
      title: 'Essential Phrases',
      icon: 'MessageCircle',
      content: [
        {
          category: 'Greetings & Respect',
          items: [
            'Tashi Delek (ta-shi de-lek) - Hello/Good luck',
            'Thuche (thu-che) - Thank you',
            'Gong da (gong-da) - Excuse me/Sorry',
            'La gyal lo (la gyal-lo) - Victory to the gods',
            'Om Mani Padme Hum - Sacred mantra'
          ]
        },
        {
          category: 'Useful Questions',
          items: [
            'Chö khang ga-par yö? - Where is the prayer hall?',
            'Chö-pa ga-dü ray? - When is the ceremony?',
            'Par gyab na di gi ray? - Can I take photos?',
            'Nga lo-pa yin - I am a visitor',
            'Kha-drin che - Much gratitude'
          ]
        }
      ]
    }
  };

  const tabs = [
    { key: 'dress', label: 'Dress Code', icon: 'Shirt' },
    { key: 'gifts', label: 'Gift Customs', icon: 'Gift' },
    { key: 'behavior', label: 'Behavior', icon: 'Users' },
    { key: 'language', label: 'Language', icon: 'MessageCircle' }
  ];

  const currentGuide = preparationGuides?.[activeTab];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
      <div className="w-full max-w-4xl max-h-[90vh] bg-card border border-border rounded-lg monastery-shadow overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="font-heading text-2xl font-semibold text-card-foreground">
              Festival Preparation Guide
            </h2>
            <p className="text-muted-foreground mt-1">
              Preparing for {festival?.name}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-md monastery-transition hover:bg-muted"
            aria-label="Close preparation guide"
          >
            <Icon name="X" size={24} />
          </button>
        </div>

        <div className="flex h-[calc(90vh-120px)]">
          {/* Sidebar */}
          <div className="w-64 border-r border-border bg-muted/30 p-4">
            <nav className="space-y-2">
              {tabs?.map((tab) => (
                <button
                  key={tab?.key}
                  onClick={() => setActiveTab(tab?.key)}
                  className={`w-full flex items-center space-x-3 p-3 rounded-lg text-left monastery-transition ${
                    activeTab === tab?.key
                      ? 'bg-primary text-primary-foreground'
                      : 'text-card-foreground hover:bg-muted'
                  }`}
                >
                  <Icon name={tab?.icon} size={20} />
                  <span className="font-medium">{tab?.label}</span>
                </button>
              ))}
            </nav>

            {/* Quick Tips */}
            <div className="mt-8 p-4 bg-accent/10 border border-accent/20 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="Lightbulb" size={16} className="text-accent" />
                <span className="font-medium text-accent">Quick Tip</span>
              </div>
              <p className="text-sm text-card-foreground">
                When in doubt, observe and follow the actions of local practitioners. 
                Respectful curiosity is always appreciated.
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                  <Icon name={currentGuide?.icon} size={24} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-semibold text-card-foreground">
                    {currentGuide?.title}
                  </h3>
                  <p className="text-muted-foreground">
                    Essential guidelines for respectful participation
                  </p>
                </div>
              </div>

              <div className="space-y-8">
                {currentGuide?.content?.map((section, index) => (
                  <div key={index}>
                    <h4 className="font-semibold text-card-foreground mb-4 flex items-center">
                      <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                      {section?.category}
                    </h4>
                    <div className="space-y-3">
                      {section?.items?.map((item, itemIndex) => (
                        <div key={itemIndex} className="flex items-start space-x-3">
                          <Icon name="Check" size={16} className="text-success mt-0.5 flex-shrink-0" />
                          <p className="text-muted-foreground">{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Audio Pronunciation for Language Tab */}
              {activeTab === 'language' && (
                <div className="mt-8 p-4 bg-primary/5 border border-primary/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <Icon name="Volume2" size={20} className="text-primary" />
                    <span className="font-medium text-card-foreground">
                      Pronunciation Guide
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    Practice these phrases before your visit. Tibetan pronunciation 
                    emphasizes tone and breath control.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="Play"
                    iconPosition="left"
                  >
                    Play Audio Guide
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-border bg-muted/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-muted-foreground">
              <Icon name="Heart" size={16} />
              <span className="text-sm">
                Your respectful participation helps preserve these sacred traditions
              </span>
            </div>
            <Button
              variant="default"
              onClick={onClose}
              iconName="BookOpen"
              iconPosition="left"
            >
              Ready to Participate
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FestivalPreparation;