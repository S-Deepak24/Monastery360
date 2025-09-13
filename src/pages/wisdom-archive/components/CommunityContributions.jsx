import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';


const CommunityContributions = () => {
  const [activeTab, setActiveTab] = useState('recent');

  const recentContributions = [
    {
      id: 1,
      type: 'story',
      title: "My Grandmother\'s Pilgrimage to Tashiding",
      contributor: "Pemba Sherpa",
      contributorAvatar: "https://randomuser.me/api/portraits/men/32.jpg",
      monastery: "Tashiding Monastery",
      submittedDate: "2025-01-10",
      status: "approved",
      description: `A heartwarming account of a 1960s pilgrimage journey, including traditional practices and community involvement that are rarely documented elsewhere.`,
      tags: ["oral-history", "pilgrimage", "family-stories"],
      likes: 24,
      comments: 8,
      featured: true
    },
    {
      id: 2,
      type: 'photo',
      title: "Rare 1970s Photographs of Rumtek Construction",
      contributor: "Dr. Tenzin Norbu",
      contributorAvatar: "https://randomuser.me/api/portraits/men/45.jpg",
      monastery: "Rumtek Monastery",
      submittedDate: "2025-01-08",
      status: "approved",
      description: `Previously unpublished photographs documenting the construction of Rumtek Monastery, showing traditional building techniques and community participation.`,
      tags: ["photography", "architecture", "historical"],
      likes: 67,
      comments: 15,
      featured: false,
      images: [
        "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
        "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=300&fit=crop"
      ]
    },
    {
      id: 3,
      type: 'document',
      title: "Traditional Butter Lamp Making Process",
      contributor: "Lhamo Dolma",
      contributorAvatar: "https://randomuser.me/api/portraits/women/28.jpg",
      monastery: "Pemayangtse Monastery",
      submittedDate: "2025-01-05",
      status: "under-review",
      description: `Detailed documentation of traditional butter lamp making techniques passed down through generations, including materials, tools, and spiritual significance.`,
      tags: ["traditions", "crafts", "spiritual-practices"],
      likes: 18,
      comments: 5,
      featured: false
    },
    {
      id: 4,
      type: 'audio',
      title: "Elder Monk's Memories of 1960s Monastery Life",
      contributor: "Karma Tshering",
      contributorAvatar: "https://randomuser.me/api/portraits/men/55.jpg",
      monastery: "Enchey Monastery",
      submittedDate: "2025-01-03",
      status: "approved",
      description: `Precious audio recording of 85-year-old monk sharing memories of daily monastery life, festivals, and changes over the decades.`,
      tags: ["oral-history", "monastery-life", "elder-wisdom"],
      likes: 45,
      comments: 12,
      featured: true,
      duration: "23:45"
    }
  ];

  const contributionGuidelines = [
    {
      icon: "Camera",
      title: "Photography Guidelines",
      description: "High-resolution images with proper permissions and cultural sensitivity"
    },
    {
      icon: "FileText",
      title: "Story Submissions",
      description: "Personal accounts, family histories, and cultural memories with context"
    },
    {
      icon: "Headphones",
      title: "Audio Recordings",
      description: "Clear recordings of interviews, teachings, or traditional songs"
    },
    {
      icon: "Archive",
      title: "Document Sharing",
      description: "Historical documents, letters, or manuscripts with proper attribution"
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'under-review': return 'bg-yellow-100 text-yellow-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'photo': return 'Camera';
      case 'story': return 'BookOpen';
      case 'audio': return 'Headphones';
      case 'document': return 'FileText';
      default: return 'File';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-heading text-2xl font-semibold text-foreground mb-2">
            Community Contributions
          </h2>
          <p className="text-muted-foreground">
            Stories, photographs, and memories shared by our community to preserve Sikkim's monastic heritage
          </p>
        </div>
        <Button variant="default" iconName="Plus" iconPosition="left">
          Share Your Story
        </Button>
      </div>
      {/* Tabs */}
      <div className="border-b border-border">
        <nav className="flex space-x-8">
          {[
            { id: 'recent', label: 'Recent Contributions', count: recentContributions?.length },
            { id: 'featured', label: 'Featured Stories', count: recentContributions?.filter(c => c?.featured)?.length },
            { id: 'guidelines', label: 'Contribution Guidelines' }
          ]?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm monastery-transition ${
                activeTab === tab?.id
                  ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
              }`}
            >
              {tab?.label}
              {tab?.count !== undefined && (
                <span className="ml-2 bg-muted text-muted-foreground px-2 py-0.5 rounded-full text-xs">
                  {tab?.count}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>
      {/* Content */}
      {activeTab === 'recent' && (
        <div className="space-y-6">
          {recentContributions?.map((contribution) => (
            <div
              key={contribution?.id}
              className="bg-card border border-border rounded-lg monastery-shadow p-6"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4">
                  <Image
                    src={contribution?.contributorAvatar}
                    alt={contribution?.contributor}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Icon name={getTypeIcon(contribution?.type)} size={16} className="text-primary" />
                      <h3 className="font-heading font-semibold text-card-foreground">
                        {contribution?.title}
                      </h3>
                      {contribution?.featured && (
                        <span className="bg-accent text-accent-foreground px-2 py-0.5 rounded-full text-xs font-medium">
                          Featured
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span>by {contribution?.contributor}</span>
                      <span>•</span>
                      <span>{new Date(contribution.submittedDate)?.toLocaleDateString()}</span>
                      <span>•</span>
                      <span>{contribution?.monastery}</span>
                    </div>
                  </div>
                </div>
                
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(contribution?.status)}`}>
                  {contribution?.status?.replace('-', ' ')?.replace(/\b\w/g, l => l?.toUpperCase())}
                </span>
              </div>

              {/* Content */}
              <div className="mb-4">
                <p className="text-muted-foreground mb-3">
                  {contribution?.description}
                </p>

                {/* Images for photo contributions */}
                {contribution?.images && (
                  <div className="grid grid-cols-2 gap-2 mb-3">
                    {contribution?.images?.map((image, index) => (
                      <div key={index} className="relative h-32 overflow-hidden rounded-lg">
                        <Image
                          src={image}
                          alt={`${contribution?.title} ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {/* Audio duration for audio contributions */}
                {contribution?.duration && (
                  <div className="flex items-center gap-2 mb-3 text-sm text-muted-foreground">
                    <Icon name="Clock" size={14} />
                    <span>Duration: {contribution?.duration}</span>
                  </div>
                )}

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {contribution?.tags?.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div className="flex items-center gap-4">
                  <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground monastery-transition">
                    <Icon name="Heart" size={16} />
                    <span>{contribution?.likes}</span>
                  </button>
                  <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground monastery-transition">
                    <Icon name="MessageCircle" size={16} />
                    <span>{contribution?.comments}</span>
                  </button>
                  <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground monastery-transition">
                    <Icon name="Share" size={16} />
                    <span>Share</span>
                  </button>
                </div>
                
                <Button variant="outline" size="sm">
                  View Details
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
      {activeTab === 'featured' && (
        <div className="space-y-6">
          {recentContributions?.filter(c => c?.featured)?.map((contribution) => (
            <div
              key={contribution?.id}
              className="bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20 rounded-lg p-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <Icon name="Star" size={20} className="text-primary" />
                <h3 className="font-heading text-xl font-semibold text-foreground">
                  Featured: {contribution?.title}
                </h3>
              </div>
              <p className="text-muted-foreground mb-4">
                {contribution?.description}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span>by {contribution?.contributor}</span>
                  <span>•</span>
                  <span>{contribution?.monastery}</span>
                </div>
                <Button variant="default" size="sm">
                  Read Full Story
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
      {activeTab === 'guidelines' && (
        <div className="space-y-6">
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="font-heading text-xl font-semibold text-card-foreground mb-4">
              How to Contribute
            </h3>
            <p className="text-muted-foreground mb-6">
              Help us preserve Sikkim's monastic heritage by sharing your stories, photographs, and memories. 
              All contributions are reviewed for cultural sensitivity and accuracy.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {contributionGuidelines?.map((guideline, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Icon name={guideline?.icon} size={24} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-card-foreground mb-2">
                      {guideline?.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {guideline?.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-muted rounded-lg p-4">
              <h4 className="font-medium text-card-foreground mb-2">
                Review Process
              </h4>
              <p className="text-sm text-muted-foreground mb-3">
                All submissions undergo a careful review process to ensure cultural sensitivity, 
                accuracy, and appropriateness. Our team of cultural experts and monastery representatives 
                review each contribution before publication.
              </p>
              <div className="flex gap-3">
                <Button variant="default">
                  Start Contributing
                </Button>
                <Button variant="outline">
                  Contact Our Team
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CommunityContributions;