import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const InteractiveTimeline = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('8th-century');

  const timelineData = [
    {
      id: '8th-century',
      period: '8th Century',
      title: "Guru Rinpoche\'s Sacred Journey",
      year: '747 CE',
      description: `Guru Padmasambhava (Guru Rinpoche) arrives in Sikkim, blessing the land and establishing the foundation of Buddhism. He consecrates sacred sites including Khecheopalri Lake and blesses the future locations of major monasteries.`,
      keyEvents: [
        'Blessing of Khecheopalri Lake',
        'Consecration of sacred caves',
        'Establishment of Nyingma tradition',
        'Prophecies about future monasteries'
      ],
      significance: 'Foundation of Buddhism in Sikkim',
      relatedMonasteries: ['Tashiding (future site)', 'Dubdi (future site)'],
      artifacts: 12,
      color: 'from-red-500 to-orange-500'
    },
    {
      id: '13th-century',
      period: '13th Century',
      title: "Early Monastic Settlements",
      year: '1200-1299 CE',
      description: `First permanent monastic settlements established by Tibetan monks fleeing political upheaval. Small hermitages and meditation caves become centers of learning and spiritual practice.`,
      keyEvents: [
        'First Tibetan monks arrive',
        'Establishment of hermitages',
        'Development of meditation practices',
        'Preservation of Tibetan texts'
      ],
      significance: 'Beginning of organized monastic life',
      relatedMonasteries: ['Early hermitages', 'Cave monasteries'],
      artifacts: 8,
      color: 'from-orange-500 to-yellow-500'
    },
    {
      id: '17th-century',
      period: '17th Century',
      title: "Golden Age of Monastery Building",
      year: '1641-1700 CE',
      description: `Major monastery construction period under the patronage of Sikkimese royalty. Dubdi Monastery (1701) becomes the first major monastery, followed by rapid expansion of monastic institutions.`,
      keyEvents: [
        'Dubdi Monastery founded (1701)',
        'Royal patronage established',
        'Systematic monastery construction',
        'Development of monastic education'
      ],
      significance: 'Establishment of major monastic centers',
      relatedMonasteries: ['Dubdi Monastery', 'Tashiding Monastery'],
      artifacts: 45,
      color: 'from-yellow-500 to-green-500'
    },
    {
      id: '18th-century',
      period: '18th Century',
      title: "Expansion and Consolidation",
      year: '1700-1799 CE',
      description: `Rapid expansion of monastic network across Sikkim. Pemayangtse Monastery (1705) becomes the premier Nyingma monastery. Development of distinctive Sikkimese Buddhist practices and architectural styles.`,
      keyEvents: [
        'Pemayangtse Monastery founded (1705)',
        'Tashiding Monastery established',
        'Development of unique practices',
        'Architectural innovations'
      ],
      significance: 'Peak of traditional monastery development',
      relatedMonasteries: ['Pemayangtse', 'Tashiding', 'Sanga Choeling'],
      artifacts: 78,
      color: 'from-green-500 to-blue-500'
    },
    {
      id: '19th-century',
      period: '19th Century',
      title: "Cultural Renaissance",
      year: '1800-1899 CE',
      description: `Period of cultural flowering with increased manuscript production, artistic development, and scholarly activities. Monasteries become centers of learning, art, and cultural preservation.`,
      keyEvents: [
        'Manuscript production increases',
        'Artistic renaissance',
        'Scholarly activities expand',
        'Cultural preservation efforts'
      ],
      significance: 'Cultural and intellectual flowering',
      relatedMonasteries: ['All major monasteries', 'New regional centers'],
      artifacts: 156,
      color: 'from-blue-500 to-purple-500'
    },
    {
      id: '20th-century',
      period: '20th Century',
      title: "Modern Challenges and Adaptations",
      year: '1900-1999 CE',
      description: `Monasteries adapt to modern challenges including political changes, modernization, and cultural preservation needs. Rumtek Monastery (1966) becomes the seat of the Karmapa, bringing international attention.`,
      keyEvents: [
        'Rumtek Monastery established (1966)',
        'Karmapa arrives in Sikkim',
        'International recognition grows',
        'Modern preservation begins'
      ],
      significance: 'Adaptation to modern world',
      relatedMonasteries: ['Rumtek Monastery', 'Enchey Monastery'],
      artifacts: 234,
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: '21st-century',
      period: '21st Century',
      title: "Digital Preservation Era",
      year: '2000-Present',
      description: `Digital revolution transforms monastery preservation and accessibility. Monastery360 and similar initiatives work to preserve and share Sikkim's monastic heritage with the global community.`,
      keyEvents: [
        'Digital preservation projects','Global accessibility initiatives','Tourism development','Cultural documentation'
      ],
      significance: 'Global preservation and sharing',
      relatedMonasteries: ['All monasteries', 'Digital archives'],
      artifacts: 1247,
      color: 'from-pink-500 to-red-500'
    }
  ];

  const selectedData = timelineData?.find(item => item?.id === selectedPeriod);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-2xl font-semibold text-foreground mb-2">
          Interactive Timeline
        </h2>
        <p className="text-muted-foreground">
          Explore the evolution of Buddhism in Sikkim from Guru Rinpoche's arrival to the digital age
        </p>
      </div>
      {/* Timeline Navigation */}
      <div className="relative">
        <div className="flex overflow-x-auto pb-4 space-x-4">
          {timelineData?.map((period, index) => (
            <button
              key={period?.id}
              onClick={() => setSelectedPeriod(period?.id)}
              className={`flex-shrink-0 relative p-4 rounded-lg border monastery-transition ${
                selectedPeriod === period?.id
                  ? 'bg-primary/10 border-primary text-primary' :'bg-card border-border text-card-foreground hover:bg-muted'
              }`}
            >
              <div className="text-center">
                <div className="font-heading font-semibold text-sm mb-1">
                  {period?.period}
                </div>
                <div className="text-xs opacity-80">
                  {period?.year}
                </div>
                <div className="text-xs mt-1 opacity-60">
                  {period?.artifacts} artifacts
                </div>
              </div>
              
              {/* Connection Line */}
              {index < timelineData?.length - 1 && (
                <div className="absolute top-1/2 -right-2 w-4 h-0.5 bg-border" />
              )}
            </button>
          ))}
        </div>
      </div>
      {/* Selected Period Details */}
      {selectedData && (
        <div className="bg-card border border-border rounded-lg monastery-shadow overflow-hidden">
          {/* Header with Gradient */}
          <div className={`bg-gradient-to-r ${selectedData?.color} p-6 text-white`}>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-heading text-2xl font-bold mb-2">
                  {selectedData?.title}
                </h3>
                <p className="text-white/90 text-lg">
                  {selectedData?.period} • {selectedData?.year}
                </p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-heading font-bold">
                  {selectedData?.artifacts}
                </div>
                <div className="text-white/80 text-sm">
                  Preserved Artifacts
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Description */}
              <div>
                <h4 className="font-heading font-semibold text-card-foreground mb-3">
                  Historical Overview
                </h4>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {selectedData?.description}
                </p>
                
                <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Icon name="Star" size={16} className="text-primary" />
                    <span className="font-medium text-card-foreground">Historical Significance</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {selectedData?.significance}
                  </p>
                </div>
              </div>

              {/* Key Events and Details */}
              <div className="space-y-4">
                <div>
                  <h4 className="font-heading font-semibold text-card-foreground mb-3">
                    Key Events
                  </h4>
                  <ul className="space-y-2">
                    {selectedData?.keyEvents?.map((event, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <Icon name="ChevronRight" size={16} className="text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{event}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-heading font-semibold text-card-foreground mb-3">
                    Related Monasteries
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedData?.relatedMonasteries?.map((monastery, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-full"
                      >
                        {monastery}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mt-6 pt-6 border-t border-border">
              <Button
                variant="default"
                iconName="Archive"
                iconPosition="left"
              >
                View Artifacts from This Period
              </Button>
              <Button
                variant="outline"
                iconName="BookOpen"
                iconPosition="left"
              >
                Read Detailed History
              </Button>
              <Button
                variant="ghost"
                iconName="Share"
                iconPosition="left"
              >
                Share Timeline
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InteractiveTimeline;