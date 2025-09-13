import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ArchiveCard = ({ item, onView, onDownload }) => {
  const getTypeIcon = (type) => {
    switch (type) {
      case 'manuscript': return 'ScrollText';
      case 'audio': return 'Headphones';
      case 'video': return 'Play';
      case 'image': return 'Image';
      case 'document': return 'FileText';
      default: return 'File';
    }
  };

  const getLanguageColor = (language) => {
    switch (language) {
      case 'tibetan': return 'bg-red-100 text-red-800';
      case 'sanskrit': return 'bg-orange-100 text-orange-800';
      case 'sikkimese': return 'bg-green-100 text-green-800';
      case 'english': return 'bg-blue-100 text-blue-800';
      case 'nepali': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg monastery-shadow hover-elevation monastery-transition">
      {/* Image/Preview */}
      <div className="relative h-48 overflow-hidden rounded-t-lg">
        <Image
          src={item?.thumbnail}
          alt={item?.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 left-3">
          <div className="bg-background/90 backdrop-blur-sm rounded-full p-2">
            <Icon name={getTypeIcon(item?.type)} size={16} className="text-primary" />
          </div>
        </div>
        <div className="absolute top-3 right-3">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLanguageColor(item?.language)}`}>
            {item?.language?.charAt(0)?.toUpperCase() + item?.language?.slice(1)}
          </span>
        </div>
      </div>
      {/* Content */}
      <div className="p-4">
        <div className="mb-3">
          <h3 className="font-heading font-semibold text-card-foreground mb-1 line-clamp-2">
            {item?.title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {item?.description}
          </p>
        </div>

        {/* Metadata */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Icon name="MapPin" size={14} />
            <span>{item?.monastery}</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Icon name="Calendar" size={14} />
            <span>{item?.period}</span>
          </div>
          
          {item?.author && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Icon name="User" size={14} />
              <span>{item?.author}</span>
            </div>
          )}
          
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Icon name="Eye" size={14} />
            <span>{item?.views} views</span>
          </div>
        </div>

        {/* Tags */}
        {item?.tags && item?.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {item?.tags?.slice(0, 3)?.map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full"
              >
                {tag}
              </span>
            ))}
            {item?.tags?.length > 3 && (
              <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full">
                +{item?.tags?.length - 3} more
              </span>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2">
          <Button
            variant="default"
            size="sm"
            onClick={() => onView(item)}
            iconName="Eye"
            iconPosition="left"
            className="flex-1"
          >
            View
          </Button>
          
          {item?.downloadable && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => onDownload(item)}
              iconName="Download"
              iconPosition="left"
            >
              Download
            </Button>
          )}
        </div>

        {/* Preservation Status */}
        {item?.preservationStatus && (
          <div className="mt-3 pt-3 border-t border-border">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${
                item?.preservationStatus === 'excellent' ? 'bg-green-500' :
                item?.preservationStatus === 'good' ? 'bg-yellow-500' :
                item?.preservationStatus === 'fair' ? 'bg-orange-500' : 'bg-red-500'
              }`} />
              <span className="text-xs text-muted-foreground">
                Preservation: {item?.preservationStatus}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ArchiveCard;