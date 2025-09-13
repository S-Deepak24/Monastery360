import React from 'react';
import { Link } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FeaturedJourneys = () => {
  const journeys = [
    {
      id: 1,
      title: "Meditation Retreat at Tashiding",
      monastery: "Tashiding Monastery",
      duration: "7 Days",
      difficulty: "Beginner Friendly",
      price: "₹12,500",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
      description: "Immerse yourself in silent meditation practice at Sikkim's most sacred monastery. Experience the profound peace of the Himalayan foothills while learning traditional Buddhist meditation techniques from resident monks.",
      highlights: [
        "Daily meditation sessions with monks",
        "Sacred Bumchu ceremony participation",
        "Himalayan sunrise meditation",
        "Traditional vegetarian meals"
      ],
      testimonial: {
        text: "This retreat transformed my understanding of inner peace. The monks' wisdom and the sacred atmosphere created a life-changing experience.",
        author: "Priya Sharma",
        location: "Mumbai",
        avatar: "https://randomuser.me/api/portraits/women/32.jpg"
      },
      nextDate: "Jan 15-22, 2025",
      spotsLeft: 3,
      rating: 4.9,
      reviews: 127
    },
    {
      id: 2,
      title: "Festival of Losar at Rumtek",
      monastery: "Rumtek Monastery",
      duration: "3 Days",
      difficulty: "All Levels",
      price: "₹8,500",
      image: "https://images.pexels.com/photos/8349833/pexels-photo-8349833.jpeg?w=600&h=400&fit=crop",
      description: "Celebrate the Tibetan New Year with authentic Chaam dances, butter sculptures, and traditional ceremonies. Witness the vibrant cultural heritage of Tibetan Buddhism in its full glory.",
      highlights: [
        "Traditional Chaam mask dances",
        "Butter sculpture exhibitions",
        "Tibetan New Year ceremonies",
        "Cultural workshops and teachings"
      ],
      testimonial: {
        text: "The colors, sounds, and spiritual energy of Losar at Rumtek created memories I'll treasure forever. Truly authentic cultural immersion.",
        author: "Lama Tenzin",
        location: "Resident Monk",
        avatar: "https://randomuser.me/api/portraits/men/45.jpg"
      },
      nextDate: "Feb 12-14, 2025",
      spotsLeft: 8,
      rating: 4.8,
      reviews: 89
    },
    {
      id: 3,
      title: "Pilgrimage Circuit of West Sikkim",
      monastery: "Multiple Monasteries",
      duration: "10 Days",
      difficulty: "Moderate",
      price: "₹18,500",
      image: "https://images.pixabay.com/photo/2019/03/15/09/49/monastery-4056877_1280.jpg?w=600&h=400&fit=crop",
      description: "Journey through the sacred circuit of West Sikkim's ancient monasteries. From Pemayangtse to Dubdi, experience the complete spiritual landscape of the region with expert cultural guides.",
      highlights: [
        "Visit 6 historic monasteries",
        "Guided cultural interpretation",
        "Traditional homestay experiences",
        "Sacred site meditation sessions"
      ],
      testimonial: {
        text: "Each monastery revealed new layers of Sikkim\'s spiritual heritage. The pilgrimage circuit offered deep cultural understanding beyond typical tourism.",
        author: "Dr. Rajesh Kumar",
        location: "Cultural Anthropologist",
        avatar: "https://randomuser.me/api/portraits/men/38.jpg"
      },
      nextDate: "Mar 5-15, 2025",
      spotsLeft: 5,
      rating: 4.9,
      reviews: 156
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Icon name="Compass" size={32} className="text-primary" />
            <h2 className="font-heading text-4xl font-bold text-foreground">
              Featured Spiritual Journeys
            </h2>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Curated experiences that honor tradition while creating meaningful connections. 
            Each journey is designed with respect for sacred spaces and authentic cultural exchange.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {journeys?.map((journey) => (
            <div
              key={journey?.id}
              className="bg-card rounded-xl overflow-hidden monastery-shadow hover-elevation monastery-transition"
            >
              {/* Image Header */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={journey?.image}
                  alt={journey?.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                {/* Price Badge */}
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                  {journey?.price}
                </div>
                
                {/* Spots Left Badge */}
                {journey?.spotsLeft <= 5 && (
                  <div className="absolute top-4 left-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-medium">
                    Only {journey?.spotsLeft} spots left
                  </div>
                )}
                
                {/* Bottom Info */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center justify-between text-white">
                    <div className="flex items-center space-x-2">
                      <Icon name="Star" size={16} className="text-yellow-400 fill-current" />
                      <span className="text-sm font-medium">{journey?.rating}</span>
                      <span className="text-sm opacity-80">({journey?.reviews})</span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm">
                      <div className="flex items-center space-x-1">
                        <Icon name="Clock" size={14} />
                        <span>{journey?.duration}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Icon name="TrendingUp" size={14} />
                        <span>{journey?.difficulty}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="mb-4">
                  <h3 className="font-heading text-xl font-semibold text-card-foreground mb-2">
                    {journey?.title}
                  </h3>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Icon name="MapPin" size={14} />
                    <span>{journey?.monastery}</span>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                  {journey?.description}
                </p>

                {/* Highlights */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-card-foreground mb-2">Journey Highlights</h4>
                  <div className="space-y-1">
                    {journey?.highlights?.slice(0, 3)?.map((highlight, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <Icon name="Check" size={12} className="text-success flex-shrink-0" />
                        <span className="text-xs text-muted-foreground">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Testimonial */}
                <div className="bg-muted/50 rounded-lg p-4 mb-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                      <Image
                        src={journey?.testimonial?.avatar}
                        alt={journey?.testimonial?.author}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-muted-foreground italic mb-2 line-clamp-2">
                        "{journey?.testimonial?.text}"
                      </p>
                      <div className="text-xs">
                        <span className="font-medium text-card-foreground">
                          {journey?.testimonial?.author}
                        </span>
                        <span className="text-muted-foreground ml-1">
                          • {journey?.testimonial?.location}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Next Date */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-xs text-muted-foreground">Next Journey</div>
                    <div className="text-sm font-medium text-primary">{journey?.nextDate}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-muted-foreground">Starting from</div>
                    <div className="text-lg font-bold text-card-foreground">{journey?.price}</div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-3">
                  <Button 
                    variant="default" 
                    className="flex-1"
                    iconName="Calendar"
                    iconPosition="left"
                  >
                    Reserve Spot
                  </Button>
                  <Button 
                    variant="outline" 
                    iconName="Info"
                  >
                    Details
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12">
          <Link to="/pilgrimage-planner">
            <Button 
              variant="outline" 
              className="px-8 py-3"
              iconName="ArrowRight"
              iconPosition="right"
            >
              Explore All Sacred Journeys
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedJourneys;