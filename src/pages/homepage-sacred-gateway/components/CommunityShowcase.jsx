import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CommunityShowcase = () => {
  const [activeTab, setActiveTab] = useState('stories');

  const visitorStories = [
    {
      id: 1,
      author: "Sarah Chen",
      location: "Singapore",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
      monastery: "Rumtek Monastery",
      visitDate: "November 2024",
      story: `The morning mist was lifting from the valleys as I approached Rumtek Monastery. The sound of monks chanting drifted through the crisp mountain air, creating an atmosphere of profound peace. During my three-day stay, I participated in meditation sessions and learned about Tibetan Buddhist philosophy from Lama Tenzin. The experience transformed my understanding of mindfulness and inner peace. The monastery's golden stupas gleaming in the sunrise will forever remain etched in my memory.`,
      images: [
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=400&h=300&fit=crop",
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop"
      ],
      tags: ["Meditation", "Cultural Learning", "Spiritual Growth"],
      likes: 127,
      comments: 23
    },
    {
      id: 2,
      author: "Rajesh Patel",
      location: "Mumbai, India",
      avatar: "https://randomuser.me/api/portraits/men/52.jpg",
      monastery: "Pemayangtse Monastery",
      visitDate: "October 2024",
      story: `As a photographer, I've visited many sacred places, but Pemayangtse Monastery offered something unique. The seven-tiered wooden sculpture depicting the celestial abode was breathtaking in its intricate detail. The monks welcomed me warmly and shared stories of the monastery's 300-year history. I spent hours capturing the interplay of light and shadow in the prayer halls, but more importantly, I captured moments of genuine spiritual devotion that reminded me why I fell in love with photography.`,
      images: [
        "https://images.pexels.com/photos/8349833/pexels-photo-8349833.jpeg?w=400&h=300&fit=crop"
      ],
      tags: ["Photography", "Architecture", "History"],
      likes: 89,
      comments: 15
    },
    {
      id: 3,
      author: "Emma Thompson",
      location: "London, UK",
      avatar: "https://randomuser.me/api/portraits/women/28.jpg",
      monastery: "Tashiding Monastery",
      visitDate: "September 2024",
      story: `The pilgrimage to Tashiding was challenging but incredibly rewarding. The monastery sits atop a hill, and the journey itself became a meditation on perseverance and faith. Local guide Pemba shared legends of the sacred site, explaining how a single visit is believed to cleanse sins. The Bumchu ceremony I witnessed was deeply moving - the unity of the community and their devotion was palpable. This experience taught me that true travel is about connecting with people and their beliefs, not just visiting places.`,
      images: [
        "https://images.pixabay.com/photo/2019/03/15/09/49/monastery-4056877_1280.jpg?w=400&h=300&fit=crop"
      ],
      tags: ["Pilgrimage", "Community", "Sacred Traditions"],
      likes: 156,
      comments: 31
    }
  ];

  const preservationProjects = [
    {
      id: 1,
      title: "Digital Manuscript Preservation",
      monastery: "Rumtek Monastery",
      progress: 78,
      description: "Digitizing ancient Tibetan manuscripts and texts to preserve them for future generations.",
      fundingGoal: "₹5,00,000",
      raised: "₹3,90,000",
      contributors: 234,
      timeline: "Completion by March 2025",
      impact: "Over 500 manuscripts preserved digitally",
      updates: [
        "Successfully digitized 78% of the collection",
        "High-resolution scanning equipment installed",
        "Training provided to local monks for maintenance"
      ]
    },
    {
      id: 2,
      title: "Structural Restoration Project",
      monastery: "Pemayangtse Monastery",
      progress: 45,
      description: "Restoring the main prayer hall and preserving traditional architectural elements.",
      fundingGoal: "₹12,00,000",
      raised: "₹5,40,000",
      contributors: 156,
      timeline: "Completion by June 2025",
      impact: "300-year-old architecture preserved",
      updates: [
        "Foundation strengthening completed",
        "Traditional materials sourced from local artisans",
        "Expert craftsmen from Tibet consulted"
      ]
    },
    {
      id: 3,
      title: "Community Education Center",
      monastery: "Enchey Monastery",
      progress: 92,
      description: "Building a center to teach traditional crafts and Buddhist philosophy to local youth.",
      fundingGoal: "₹8,00,000",
      raised: "₹7,36,000",
      contributors: 189,
      timeline: "Opening January 2025",
      impact: "50+ youth enrolled in programs",
      updates: [
        "Construction 92% complete",
        "Equipment and materials delivered",
        "First batch of students already registered"
      ]
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Icon name="Users" size={32} className="text-primary" />
            <h2 className="font-heading text-4xl font-bold text-foreground">
              Community & Preservation
            </h2>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Real stories from mindful travelers and ongoing efforts to preserve Sikkim's 
            sacred heritage for future generations through community collaboration.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="bg-card rounded-lg p-2 monastery-shadow">
            <div className="flex space-x-2">
              <button
                onClick={() => setActiveTab('stories')}
                className={`px-6 py-3 rounded-md monastery-transition font-medium ${
                  activeTab === 'stories' ?'bg-primary text-primary-foreground' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <Icon name="MessageCircle" size={16} className="mr-2 inline" />
                Visitor Stories
              </button>
              <button
                onClick={() => setActiveTab('preservation')}
                className={`px-6 py-3 rounded-md monastery-transition font-medium ${
                  activeTab === 'preservation' ?'bg-primary text-primary-foreground' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <Icon name="Shield" size={16} className="mr-2 inline" />
                Preservation Projects
              </button>
            </div>
          </div>
        </div>

        {/* Visitor Stories Tab */}
        {activeTab === 'stories' && (
          <div className="space-y-8">
            {visitorStories?.map((story) => (
              <div
                key={story?.id}
                className="bg-card rounded-xl p-6 monastery-shadow hover-elevation monastery-transition"
              >
                <div className="flex items-start space-x-4 mb-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                    <Image
                      src={story?.avatar}
                      alt={story?.author}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-card-foreground">{story?.author}</h3>
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <Icon name="MapPin" size={14} />
                          <span>{story?.location}</span>
                          <span>•</span>
                          <span>Visited {story?.visitDate}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-primary mt-1">
                          <Icon name="Mountain" size={14} />
                          <span>{story?.monastery}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <Icon name="Heart" size={14} />
                          <span>{story?.likes}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Icon name="MessageCircle" size={14} />
                          <span>{story?.comments}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-muted-foreground leading-relaxed">
                    {story?.story}
                  </p>
                </div>

                {/* Story Images */}
                {story?.images && story?.images?.length > 0 && (
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    {story?.images?.map((image, index) => (
                      <div key={index} className="rounded-lg overflow-hidden">
                        <Image
                          src={image}
                          alt={`${story?.monastery} - ${index + 1}`}
                          className="w-full h-48 object-cover hover-elevation monastery-transition"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {story?.tags?.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex space-x-4">
                    <button className="flex items-center space-x-2 text-muted-foreground hover:text-accent monastery-transition">
                      <Icon name="Heart" size={16} />
                      <span className="text-sm">Like</span>
                    </button>
                    <button className="flex items-center space-x-2 text-muted-foreground hover:text-primary monastery-transition">
                      <Icon name="MessageCircle" size={16} />
                      <span className="text-sm">Comment</span>
                    </button>
                    <button className="flex items-center space-x-2 text-muted-foreground hover:text-secondary monastery-transition">
                      <Icon name="Share" size={16} />
                      <span className="text-sm">Share</span>
                    </button>
                  </div>
                  <Button variant="outline" size="sm">
                    Read Full Story
                  </Button>
                </div>
              </div>
            ))}

            <div className="text-center">
              <Button 
                variant="outline" 
                className="px-8 py-3"
                iconName="Plus"
                iconPosition="left"
              >
                Share Your Story
              </Button>
            </div>
          </div>
        )}

        {/* Preservation Projects Tab */}
        {activeTab === 'preservation' && (
          <div className="grid lg:grid-cols-2 gap-8">
            {preservationProjects?.map((project) => (
              <div
                key={project?.id}
                className="bg-card rounded-xl p-6 monastery-shadow hover-elevation monastery-transition"
              >
                <div className="mb-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-heading text-xl font-semibold text-card-foreground">
                      {project?.title}
                    </h3>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">{project?.progress}%</div>
                      <div className="text-xs text-muted-foreground">Complete</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-3">
                    <Icon name="MapPin" size={14} />
                    <span>{project?.monastery}</span>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    {project?.description}
                  </p>
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium text-card-foreground">{project?.progress}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full monastery-transition"
                      style={{ width: `${project?.progress}%` }}
                    ></div>
                  </div>
                </div>

                {/* Funding Info */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <div className="text-sm text-muted-foreground">Raised</div>
                    <div className="font-semibold text-success">{project?.raised}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Goal</div>
                    <div className="font-semibold text-card-foreground">{project?.fundingGoal}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Contributors</div>
                    <div className="font-semibold text-primary">{project?.contributors}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Timeline</div>
                    <div className="font-semibold text-card-foreground text-xs">{project?.timeline}</div>
                  </div>
                </div>

                {/* Impact */}
                <div className="bg-success/10 rounded-lg p-3 mb-4">
                  <div className="flex items-center space-x-2 mb-1">
                    <Icon name="Target" size={16} className="text-success" />
                    <span className="font-medium text-success">Project Impact</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{project?.impact}</p>
                </div>

                {/* Recent Updates */}
                <div className="mb-4">
                  <h4 className="font-medium text-card-foreground mb-2">Recent Updates</h4>
                  <div className="space-y-2">
                    {project?.updates?.slice(0, 2)?.map((update, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <Icon name="Check" size={12} className="text-success mt-1 flex-shrink-0" />
                        <span className="text-xs text-muted-foreground">{update}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-3">
                  <Button 
                    variant="default" 
                    className="flex-1"
                    iconName="Heart"
                    iconPosition="left"
                  >
                    Support Project
                  </Button>
                  <Button 
                    variant="outline"
                    iconName="Info"
                  >
                    Learn More
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default CommunityShowcase;