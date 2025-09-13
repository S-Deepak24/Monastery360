import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ValueProposition = () => {
  const values = [
    {
      id: 1,
      icon: "Shield",
      title: "Sacred Preservation",
      description: "Every visit contributes to the digital preservation of ancient monasteries, ensuring these sacred spaces remain accessible for future generations.",
      features: [
        "High-resolution 360° documentation",
        "Digital manuscript archiving",
        "Architectural heritage mapping",
        "Cultural practice recording"
      ],
      impact: "500+ manuscripts digitally preserved",
      color: "primary"
    },
    {
      id: 2,
      icon: "Users",
      title: "Authentic Community",
      description: "Connect with local monks, cultural guides, and fellow travelers who share your respect for sacred traditions and mindful exploration.",
      features: [
        "Verified local cultural guides",
        "Direct monastery partnerships",
        "Respectful tourism practices",
        "Community-driven experiences"
      ],
      impact: "98% visitor satisfaction rate",
      color: "accent"
    },
    {
      id: 3,
      icon: "Eye",
      title: "Immersive Technology",
      description: "Experience monasteries through cutting-edge virtual reality, interactive maps, and augmented reality features that honor the sacred nature of these spaces.",
      features: [
        "Virtual reality monastery tours",
        "Interactive cultural timelines",
        "Augmented reality guides",
        "Multi-language support"
      ],
      impact: "50,000+ virtual visitors monthly",
      color: "secondary"
    }
  ];

  const statistics = [
    {
      number: "24",
      label: "Sacred Monasteries",
      description: "Documented and preserved"
    },
    {
      number: "15,000+",
      label: "Mindful Visitors",
      description: "Respectful cultural experiences"
    },
    {
      number: "500+",
      label: "Ancient Manuscripts",
      description: "Digitally preserved"
    },
    {
      number: "98%",
      label: "Satisfaction Rate",
      description: "Authentic experiences"
    }
  ];

  const getColorClasses = (color) => {
    switch (color) {
      case 'primary':
        return {
          bg: 'bg-primary/10',
          text: 'text-primary',
          border: 'border-primary/20'
        };
      case 'accent':
        return {
          bg: 'bg-accent/10',
          text: 'text-accent',
          border: 'border-accent/20'
        };
      case 'secondary':
        return {
          bg: 'bg-secondary/10',
          text: 'text-secondary',
          border: 'border-secondary/20'
        };
      default:
        return {
          bg: 'bg-muted/10',
          text: 'text-muted-foreground',
          border: 'border-muted/20'
        };
    }
  };

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 border border-primary rounded-full"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 border border-accent rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-secondary rounded-full"></div>
      </div>
      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Icon name="Compass" size={32} className="text-primary" />
            <h2 className="font-heading text-4xl font-bold text-foreground">
              Where Ancient Wisdom Meets Modern Exploration
            </h2>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Monastery360 bridges the sacred and digital worlds, creating meaningful connections 
            between travelers and Sikkim's living monastic traditions through respectful innovation.
          </p>
        </div>

        {/* Value Propositions */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {values?.map((value) => {
            const colorClasses = getColorClasses(value?.color);
            return (
              <div
                key={value?.id}
                className="bg-card rounded-xl p-8 monastery-shadow hover-elevation monastery-transition"
              >
                <div className={`w-16 h-16 ${colorClasses?.bg} rounded-xl flex items-center justify-center mb-6`}>
                  <Icon name={value?.icon} size={32} className={colorClasses?.text} />
                </div>
                <h3 className="font-heading text-xl font-semibold text-card-foreground mb-3">
                  {value?.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {value?.description}
                </p>
                <div className="space-y-3 mb-6">
                  {value?.features?.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <Icon name="Check" size={16} className="text-success flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
                <div className={`${colorClasses?.bg} ${colorClasses?.border} border rounded-lg p-4 mb-6`}>
                  <div className="flex items-center space-x-2">
                    <Icon name="TrendingUp" size={16} className={colorClasses?.text} />
                    <span className={`font-semibold ${colorClasses?.text}`}>Impact</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{value?.impact}</p>
                </div>
                <Button 
                  variant="outline" 
                  fullWidth
                  className={`border-${value?.color}/30 hover:bg-${value?.color}/10`}
                  iconName="ArrowRight"
                  iconPosition="right"
                >
                  Explore {value?.title}
                </Button>
              </div>
            );
          })}
        </div>

        {/* Statistics Section */}
        <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 rounded-2xl p-8 mb-16">
          <div className="text-center mb-8">
            <h3 className="font-heading text-2xl font-bold text-foreground mb-2">
              Our Sacred Impact
            </h3>
            <p className="text-muted-foreground">
              Measurable contributions to cultural preservation and mindful tourism
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {statistics?.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">
                  {stat?.number}
                </div>
                <div className="font-semibold text-foreground mb-1">
                  {stat?.label}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat?.description}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-card rounded-2xl p-8 lg:p-12 monastery-shadow text-center">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <Icon name="Mountain" size={40} className="text-primary" />
              <h3 className="font-heading text-3xl font-bold text-card-foreground">
                Begin Your Sacred Journey
              </h3>
            </div>

            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Join thousands of mindful travelers who have discovered the transformative power 
              of authentic cultural connection. Every journey supports monastery preservation 
              and community development.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/monastery-explorer">
                <Button 
                  variant="default" 
                  className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-3"
                  iconName="Compass"
                  iconPosition="left"
                >
                  Explore Monasteries
                </Button>
              </Link>
              <Link to="/virtual-sanctuary">
                <Button 
                  variant="outline" 
                  className="px-8 py-3"
                  iconName="Eye"
                  iconPosition="left"
                >
                  Virtual Sanctuary Tour
                </Button>
              </Link>
              <Link to="/pilgrimage-planner">
                <Button 
                  variant="outline" 
                  className="px-8 py-3"
                  iconName="MapPin"
                  iconPosition="left"
                >
                  Plan Pilgrimage
                </Button>
              </Link>
            </div>

            <div className="mt-8 pt-8 border-t border-border">
              <div className="flex items-center justify-center space-x-8 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <Icon name="Shield" size={16} className="text-success" />
                  <span>Culturally Respectful</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Users" size={16} className="text-primary" />
                  <span>Community Supported</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Heart" size={16} className="text-accent" />
                  <span>Preservation Focused</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValueProposition;