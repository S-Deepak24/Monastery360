import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PreservationTracker = () => {
  const projects = [
    {
      id: 1,
      title: "Tashiding Monastery Manuscript Digitization",
      description: "Digitizing 200+ ancient texts from the sacred Tashiding Monastery, including rare Dzogchen teachings.",
      progress: 75,
      fundingGoal: 50000,
      fundingRaised: 37500,
      urgency: 'high',
      monastery: 'Tashiding Monastery',
      estimatedCompletion: '2025-06-30',
      volunteersNeeded: 8,
      status: 'active'
    },
    {
      id: 2,
      title: "Oral History Documentation Project",
      description: "Recording and preserving stories from elder monks across 12 monasteries before this knowledge is lost.",
      progress: 45,
      fundingGoal: 30000,
      fundingRaised: 13500,
      urgency: 'critical',
      monastery: 'Multiple Monasteries',
      estimatedCompletion: '2025-12-31',
      volunteersNeeded: 15,
      status: 'active'
    },
    {
      id: 3,
      title: "Enchey Monastery Architecture Documentation",
      description: "3D scanning and detailed documentation of traditional construction techniques and architectural elements.",
      progress: 90,
      fundingGoal: 25000,
      fundingRaised: 24000,
      urgency: 'medium',
      monastery: 'Enchey Monastery',
      estimatedCompletion: '2025-03-15',
      volunteersNeeded: 3,
      status: 'completing'
    },
    {
      id: 4,
      title: "Dubdi Monastery Restoration Archive",
      description: "Creating comprehensive documentation of restoration processes and traditional building methods.",
      progress: 20,
      fundingGoal: 40000,
      fundingRaised: 8000,
      urgency: 'medium',
      monastery: 'Dubdi Monastery',
      estimatedCompletion: '2026-01-31',
      volunteersNeeded: 12,
      status: 'planning'
    }
  ];

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'critical': return 'text-red-600 bg-red-50 border-red-200';
      case 'high': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      default: return 'text-green-600 bg-green-50 border-green-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return 'Play';
      case 'completing': return 'CheckCircle';
      case 'planning': return 'Clock';
      default: return 'Circle';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-heading text-2xl font-semibold text-foreground mb-2">
            Preservation Progress
          </h2>
          <p className="text-muted-foreground">
            Active conservation projects protecting Sikkim's monastic heritage for future generations
          </p>
        </div>
        <Button variant="default" iconName="Plus" iconPosition="left">
          Support a Project
        </Button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {projects?.map((project) => (
          <div
            key={project?.id}
            className="bg-card border border-border rounded-lg monastery-shadow p-6"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Icon name={getStatusIcon(project?.status)} size={16} className="text-primary" />
                  <h3 className="font-heading font-semibold text-card-foreground">
                    {project?.title}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {project?.description}
                </p>
              </div>
              <div className={`px-2 py-1 rounded-full text-xs font-medium border ${getUrgencyColor(project?.urgency)}`}>
                {project?.urgency?.charAt(0)?.toUpperCase() + project?.urgency?.slice(1)}
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-card-foreground">Progress</span>
                <span className="text-sm text-muted-foreground">{project?.progress}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className="bg-primary rounded-full h-2 monastery-transition"
                  style={{ width: `${project?.progress}%` }}
                />
              </div>
            </div>

            {/* Funding Progress */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-card-foreground">Funding</span>
                <span className="text-sm text-muted-foreground">
                  ₹{project?.fundingRaised?.toLocaleString()} / ₹{project?.fundingGoal?.toLocaleString()}
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className="bg-accent rounded-full h-2 monastery-transition"
                  style={{ width: `${(project?.fundingRaised / project?.fundingGoal) * 100}%` }}
                />
              </div>
            </div>

            {/* Details */}
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Icon name="MapPin" size={14} />
                <span>{project?.monastery}</span>
              </div>
              
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Icon name="Calendar" size={14} />
                <span>Est. completion: {new Date(project.estimatedCompletion)?.toLocaleDateString()}</span>
              </div>
              
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Icon name="Users" size={14} />
                <span>{project?.volunteersNeeded} volunteers needed</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <Button
                variant="default"
                size="sm"
                className="flex-1"
                iconName="Heart"
                iconPosition="left"
              >
                Donate
              </Button>
              <Button
                variant="outline"
                size="sm"
                iconName="UserPlus"
                iconPosition="left"
              >
                Volunteer
              </Button>
              <Button
                variant="ghost"
                size="sm"
                iconName="ExternalLink"
              >
                Details
              </Button>
            </div>
          </div>
        ))}
      </div>
      {/* Summary Stats */}
      <div className="bg-primary/5 border border-primary/20 rounded-lg p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-2xl font-heading font-bold text-primary mb-1">1,247</div>
            <div className="text-sm text-muted-foreground">Items Preserved</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-heading font-bold text-primary mb-1">₹2.1M</div>
            <div className="text-sm text-muted-foreground">Funds Raised</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-heading font-bold text-primary mb-1">156</div>
            <div className="text-sm text-muted-foreground">Volunteers</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-heading font-bold text-primary mb-1">23</div>
            <div className="text-sm text-muted-foreground">Monasteries</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreservationTracker;