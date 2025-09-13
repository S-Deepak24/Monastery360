import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MindfulTravelToolkit = () => {
  const [activeSection, setActiveSection] = useState('packing');

  const sections = [
    { id: 'packing', name: 'Packing Lists', icon: 'Package' },
    { id: 'preparation', name: 'Altitude Prep', icon: 'Mountain' },
    { id: 'cultural', name: 'Cultural Guide', icon: 'Users' },
    { id: 'spiritual', name: 'Spiritual Prep', icon: 'Heart' }
  ];

  const packingLists = {
    spring: {
      name: 'Spring (March - May)',
      temperature: '10°C - 20°C',
      items: [
        'Layered clothing (light wool, fleece)',
        'Waterproof jacket and pants',
        'Comfortable walking shoes',
        'Warm hat and gloves',
        'Sunglasses and sunscreen',
        'Personal water bottle',
        'First aid kit',
        'Meditation cushion (optional)',
        'Journal and pen',
        'Camera with extra batteries'
      ]
    },
    summer: {
      name: 'Summer (June - August)',
      temperature: '15°C - 25°C',
      items: [
        'Light cotton clothing',
        'Rain jacket (monsoon season)',
        'Sturdy hiking boots',
        'Quick-dry pants',
        'Insect repellent',
        'Umbrella',
        'Waterproof bag covers',
        'Meditation shawl',
        'Herbal tea packets',
        'Portable phone charger'
      ]
    },
    autumn: {
      name: 'Autumn (September - November)',
      temperature: '5°C - 18°C',
      items: [
        'Warm layers (thermal wear)',
        'Down jacket',
        'Waterproof hiking boots',
        'Warm socks and gloves',
        'Scarf and warm hat',
        'Lip balm and moisturizer',
        'Headlamp with batteries',
        'Prayer beads (optional)',
        'Notebook for reflections',
        'Portable oxygen (high altitude)'
      ]
    },
    winter: {
      name: 'Winter (December - February)',
      temperature: '-5°C - 10°C',
      items: [
        'Heavy winter clothing',
        'Insulated boots',
        'Multiple warm layers',
        'Hand and foot warmers',
        'Balaclava or face mask',
        'High-altitude sunglasses',
        'Thick sleeping bag',
        'Thermos flask',
        'Emergency whistle',
        'Altitude sickness medication'
      ]
    }
  };

  const altitudePreparation = [
    {
      title: 'Pre-Arrival Preparation',
      icon: 'Calendar',
      tips: [
        'Start cardiovascular exercise 4-6 weeks before travel',
        'Practice deep breathing exercises daily',
        'Stay well-hydrated in the weeks leading up to your trip',
        'Avoid alcohol and smoking before and during your visit',
        'Consider consulting a doctor about altitude sickness medication'
      ]
    },
    {
      title: 'Upon Arrival',
      icon: 'MapPin',
      tips: [
        'Ascend gradually - spend 2-3 days in Gangtok before going higher',
        'Drink plenty of water (3-4 liters per day)',
        'Eat light, high-carbohydrate meals',
        'Avoid strenuous activity for the first 24-48 hours',
        'Sleep at lower altitudes when possible'
      ]
    },
    {
      title: 'Warning Signs',
      icon: 'AlertTriangle',
      tips: [
        'Headache, nausea, and fatigue are common initially',
        'Seek immediate help for severe symptoms: confusion, difficulty breathing',
        'Descend immediately if symptoms worsen',
        'Always travel with a companion at high altitudes',
        'Keep emergency contact numbers readily available'
      ]
    }
  ];

  const culturalGuidelines = [
    {
      category: 'Monastery Etiquette',
      icon: 'Home',
      guidelines: [
        'Remove shoes before entering prayer halls',
        'Dress modestly - cover shoulders and knees',
        'Maintain silence in meditation areas',
        'Ask permission before photographing people',
        'Walk clockwise around stupas and prayer wheels',
        'Do not point feet toward Buddha statues',
        'Turn off mobile phones in sacred spaces',
        'Offer donations respectfully in designated boxes'
      ]
    },
    {
      category: 'Local Customs',
      icon: 'Users',
      guidelines: [
        'Greet with "Namaste" with palms together',
        'Accept offerings with both hands',
        'Remove hats when meeting elders',
        'Avoid public displays of affection',
        'Respect local dress codes',
        'Learn basic Nepali/Tibetan phrases',
        'Be patient with different time concepts',
        'Show interest in local traditions'
      ]
    },
    {
      category: 'Photography Ethics',
      icon: 'Camera',
      guidelines: [
        'Always ask permission before photographing people',
        'Respect "no photography" signs in sacred areas',
        'Avoid flash photography near ancient artifacts',
        'Share photos respectfully on social media',
        'Consider purchasing local artwork instead of just taking photos',
        'Respect privacy during personal moments of prayer',
        'Tip local people if they pose for photos',
        'Learn about the significance of what you\'re photographing'
      ]
    }
  ];

  const spiritualPreparation = [
    {
      title: 'Meditation Practices',
      icon: 'Circle',
      content: `Begin with 10-15 minutes of daily meditation practice:\n\n• Mindful breathing: Focus on natural breath rhythm\n• Walking meditation: Practice mindful movement\n• Loving-kindness meditation: Cultivate compassion\n• Body scan: Develop awareness of physical sensations\n\nGradually increase duration as your visit approaches. This preparation will enhance your monastery experiences and help you connect more deeply with the spiritual atmosphere.`
    },
    {
      title: 'Basic Buddhist Philosophy',
      icon: 'BookOpen',
      content: `Understanding core concepts will enrich your pilgrimage:\n\n• Four Noble Truths: Foundation of Buddhist teaching\n• Eightfold Path: Guidelines for ethical living\n• Karma: Law of cause and effect\n• Impermanence: Everything changes\n• Compassion: Universal love and kindness\n\nRead introductory texts or listen to dharma talks before your journey. This knowledge will help you appreciate the teachings you'll encounter.`
    },
    {
      title: 'Tibetan Language Basics',icon: 'MessageCircle',
      content: `Learn essential phrases for meaningful connections:\n\n• Tashi Delek - Hello/Good luck\n• Thuk-je-che - Thank you\n• Gong-da-po-yod-pe? - Do you understand?\n• La-so - Goodbye\n• Om Mani Padme Hum - Sacred mantra\n\nPractice pronunciation with online resources. Even basic attempts at local language show respect and often lead to warmer interactions with monks and locals.`
    }
  ];

  const renderPackingSection = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {Object.entries(packingLists)?.map(([season, list]) => (
          <div key={season} className="bg-muted/30 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-card-foreground">{list?.name}</h4>
              <span className="text-sm text-muted-foreground">{list?.temperature}</span>
            </div>
            <ul className="space-y-2">
              {list?.items?.map((item, index) => (
                <li key={index} className="flex items-start space-x-2 text-sm">
                  <Icon name="Check" size={14} className="text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );

  const renderPreparationSection = () => (
    <div className="space-y-6">
      {altitudePreparation?.map((section, index) => (
        <div key={index} className="bg-muted/30 rounded-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name={section?.icon} size={20} className="text-primary" />
            </div>
            <h4 className="font-semibold text-card-foreground">{section?.title}</h4>
          </div>
          <ul className="space-y-2">
            {section?.tips?.map((tip, tipIndex) => (
              <li key={tipIndex} className="flex items-start space-x-2 text-sm">
                <Icon name="ArrowRight" size={14} className="text-muted-foreground mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground">{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );

  const renderCulturalSection = () => (
    <div className="space-y-6">
      {culturalGuidelines?.map((category, index) => (
        <div key={index} className="bg-muted/30 rounded-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
              <Icon name={category?.icon} size={20} className="text-accent" />
            </div>
            <h4 className="font-semibold text-card-foreground">{category?.category}</h4>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {category?.guidelines?.map((guideline, guideIndex) => (
              <div key={guideIndex} className="flex items-start space-x-2 text-sm">
                <Icon name="Dot" size={14} className="text-accent mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground">{guideline}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  const renderSpiritualSection = () => (
    <div className="space-y-6">
      {spiritualPreparation?.map((section, index) => (
        <div key={index} className="bg-muted/30 rounded-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
              <Icon name={section?.icon} size={20} className="text-secondary" />
            </div>
            <h4 className="font-semibold text-card-foreground">{section?.title}</h4>
          </div>
          <div className="text-sm text-muted-foreground whitespace-pre-line leading-relaxed">
            {section?.content}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="p-6 border-b border-border">
        <h3 className="font-heading font-semibold text-xl text-card-foreground mb-2">
          Mindful Travel Toolkit
        </h3>
        <p className="text-muted-foreground">
          Essential preparation guides for a respectful and meaningful pilgrimage
        </p>
      </div>
      <div className="flex border-b border-border overflow-x-auto">
        {sections?.map((section) => (
          <button
            key={section?.id}
            onClick={() => setActiveSection(section?.id)}
            className={`flex-1 min-w-0 flex items-center justify-center space-x-2 px-4 py-3 monastery-transition ${
              activeSection === section?.id
                ? 'bg-primary/10 text-primary border-b-2 border-primary' :'text-muted-foreground hover:text-foreground hover:bg-muted'
            }`}
          >
            <Icon name={section?.icon} size={16} />
            <span className="text-sm font-medium hidden sm:inline">{section?.name}</span>
          </button>
        ))}
      </div>
      <div className="p-6">
        {activeSection === 'packing' && renderPackingSection()}
        {activeSection === 'preparation' && renderPreparationSection()}
        {activeSection === 'cultural' && renderCulturalSection()}
        {activeSection === 'spiritual' && renderSpiritualSection()}
      </div>
      <div className="p-6 border-t border-border bg-muted/30">
        <div className="flex items-center space-x-3 mb-4">
          <Icon name="Download" size={20} className="text-primary" />
          <span className="font-semibold text-card-foreground">Download Resources</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Button variant="outline" size="sm">
            <Icon name="FileText" size={16} className="mr-2" />
            Complete Packing Checklist
          </Button>
          <Button variant="outline" size="sm">
            <Icon name="BookOpen" size={16} className="mr-2" />
            Cultural Etiquette Guide
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MindfulTravelToolkit;