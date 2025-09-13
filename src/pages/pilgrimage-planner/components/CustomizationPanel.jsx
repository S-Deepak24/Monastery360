import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const CustomizationPanel = ({ selectedTemplate, onCustomize, customization, onUpdateCustomization }) => {
  const [activeTab, setActiveTab] = useState('preferences');

  const tabs = [
    { id: 'preferences', name: 'Preferences', icon: 'Settings' },
    { id: 'accommodation', name: 'Stay', icon: 'Home' },
    { id: 'activities', name: 'Activities', icon: 'Activity' },
    { id: 'logistics', name: 'Logistics', icon: 'MapPin' }
  ];

  const physicalLevels = [
    { value: 'easy', label: 'Easy - Minimal walking, accessible paths' },
    { value: 'moderate', label: 'Moderate - Some hiking, good fitness required' },
    { value: 'challenging', label: 'Challenging - Extensive trekking, high altitude' }
  ];

  const spiritualInterests = [
    { value: 'meditation', label: 'Meditation & Mindfulness' },
    { value: 'philosophy', label: 'Buddhist Philosophy' },
    { value: 'architecture', label: 'Sacred Architecture' },
    { value: 'festivals', label: 'Festivals & Ceremonies' },
    { value: 'history', label: 'Cultural History' },
    { value: 'art', label: 'Traditional Arts & Crafts' }
  ];

  const accommodationTypes = [
    { value: 'monastery', label: 'Monastery Guesthouses' },
    { value: 'eco-lodge', label: 'Eco-Lodges' },
    { value: 'homestay', label: 'Local Homestays' },
    { value: 'hotel', label: 'Traditional Hotels' }
  ];

  const transportOptions = [
    { value: 'helicopter', label: 'Helicopter Services' },
    { value: 'private-car', label: 'Private Vehicle' },
    { value: 'shared-transport', label: 'Shared Transport' },
    { value: 'trekking', label: 'Trekking Routes' }
  ];

  if (!selectedTemplate) {
    return (
      <div className="bg-card border border-border rounded-lg p-8 text-center">
        <Icon name="Settings" size={48} className="text-muted-foreground mx-auto mb-4" />
        <h3 className="font-heading font-semibold text-lg text-card-foreground mb-2">
          Customize Your Journey
        </h3>
        <p className="text-muted-foreground">
          Select a pilgrimage template to begin customizing your sacred journey
        </p>
      </div>
    );
  }

  const renderPreferencesTab = () => (
    <div className="space-y-6">
      <div>
        <h4 className="font-semibold text-card-foreground mb-4">Physical Ability Level</h4>
        <Select
          options={physicalLevels}
          value={customization?.physicalLevel}
          onChange={(value) => onUpdateCustomization({ ...customization, physicalLevel: value })}
          placeholder="Select your fitness level"
        />
      </div>

      <div>
        <h4 className="font-semibold text-card-foreground mb-4">Spiritual Interests</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {spiritualInterests?.map((interest) => (
            <Checkbox
              key={interest?.value}
              label={interest?.label}
              checked={customization?.spiritualInterests?.includes(interest?.value)}
              onChange={(e) => {
                const interests = customization?.spiritualInterests || [];
                const newInterests = e?.target?.checked
                  ? [...interests, interest?.value]
                  : interests?.filter(i => i !== interest?.value);
                onUpdateCustomization({ ...customization, spiritualInterests: newInterests });
              }}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Duration (Days)"
          type="number"
          value={customization?.duration}
          onChange={(e) => onUpdateCustomization({ ...customization, duration: e?.target?.value })}
          placeholder="7"
          min="1"
          max="30"
        />
        <Input
          label="Group Size"
          type="number"
          value={customization?.groupSize}
          onChange={(e) => onUpdateCustomization({ ...customization, groupSize: e?.target?.value })}
          placeholder="2"
          min="1"
          max="20"
        />
      </div>
    </div>
  );

  const renderAccommodationTab = () => (
    <div className="space-y-6">
      <div>
        <h4 className="font-semibold text-card-foreground mb-4">Preferred Accommodation</h4>
        <div className="grid grid-cols-1 gap-3">
          {accommodationTypes?.map((type) => (
            <Checkbox
              key={type?.value}
              label={type?.label}
              checked={customization?.accommodationTypes?.includes(type?.value)}
              onChange={(e) => {
                const types = customization?.accommodationTypes || [];
                const newTypes = e?.target?.checked
                  ? [...types, type?.value]
                  : types?.filter(t => t !== type?.value);
                onUpdateCustomization({ ...customization, accommodationTypes: newTypes });
              }}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          label="Budget Range (per night)"
          options={[
            { value: 'budget', label: '₹500 - ₹1,500' },
            { value: 'mid-range', label: '₹1,500 - ₹3,500' },
            { value: 'luxury', label: '₹3,500+' }
          ]}
          value={customization?.budgetRange}
          onChange={(value) => onUpdateCustomization({ ...customization, budgetRange: value })}
          placeholder="Select budget range"
        />
        <Select
          label="Room Preference"
          options={[
            { value: 'single', label: 'Single Room' },
            { value: 'double', label: 'Double Room' },
            { value: 'shared', label: 'Shared Dormitory' }
          ]}
          value={customization?.roomPreference}
          onChange={(value) => onUpdateCustomization({ ...customization, roomPreference: value })}
          placeholder="Select room type"
        />
      </div>
    </div>
  );

  const renderActivitiesTab = () => (
    <div className="space-y-6">
      <div>
        <h4 className="font-semibold text-card-foreground mb-4">Special Activities</h4>
        <div className="grid grid-cols-1 gap-3">
          {[
            'Guided meditation sessions',
            'Philosophy discussions with monks',
            'Traditional art workshops',
            'Local cooking classes',
            'Photography tours',
            'Sunrise/sunset ceremonies'
          ]?.map((activity) => (
            <Checkbox
              key={activity}
              label={activity}
              checked={customization?.specialActivities?.includes(activity)}
              onChange={(e) => {
                const activities = customization?.specialActivities || [];
                const newActivities = e?.target?.checked
                  ? [...activities, activity]
                  : activities?.filter(a => a !== activity);
                onUpdateCustomization({ ...customization, specialActivities: newActivities });
              }}
            />
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-semibold text-card-foreground mb-4">Dietary Requirements</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            'Vegetarian',
            'Vegan',
            'Gluten-free',
            'No dietary restrictions'
          ]?.map((diet) => (
            <Checkbox
              key={diet}
              label={diet}
              checked={customization?.dietaryRequirements?.includes(diet)}
              onChange={(e) => {
                const requirements = customization?.dietaryRequirements || [];
                const newRequirements = e?.target?.checked
                  ? [...requirements, diet]
                  : requirements?.filter(r => r !== diet);
                onUpdateCustomization({ ...customization, dietaryRequirements: newRequirements });
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );

  const renderLogisticsTab = () => (
    <div className="space-y-6">
      <div>
        <h4 className="font-semibold text-card-foreground mb-4">Transportation</h4>
        <Select
          options={transportOptions}
          value={customization?.transportation}
          onChange={(value) => onUpdateCustomization({ ...customization, transportation: value })}
          placeholder="Select transport preference"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Preferred Start Date"
          type="date"
          value={customization?.startDate}
          onChange={(e) => onUpdateCustomization({ ...customization, startDate: e?.target?.value })}
        />
        <Select
          label="Guide Preference"
          options={[
            { value: 'local-guide', label: 'Local Cultural Guide' },
            { value: 'spiritual-guide', label: 'Spiritual Guide' },
            { value: 'self-guided', label: 'Self-Guided with Materials' }
          ]}
          value={customization?.guidePreference}
          onChange={(value) => onUpdateCustomization({ ...customization, guidePreference: value })}
          placeholder="Select guide type"
        />
      </div>

      <div>
        <h4 className="font-semibold text-card-foreground mb-4">Special Requirements</h4>
        <textarea
          className="w-full p-3 border border-border rounded-md bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
          rows="4"
          placeholder="Any special requirements, accessibility needs, or additional requests..."
          value={customization?.specialRequirements || ''}
          onChange={(e) => onUpdateCustomization({ ...customization, specialRequirements: e?.target?.value })}
        />
      </div>
    </div>
  );

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="p-6 border-b border-border">
        <h3 className="font-heading font-semibold text-xl text-card-foreground mb-2">
          Customize: {selectedTemplate?.name}
        </h3>
        <p className="text-muted-foreground">
          Tailor your pilgrimage to create a meaningful spiritual journey
        </p>
      </div>
      <div className="flex border-b border-border">
        {tabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => setActiveTab(tab?.id)}
            className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 monastery-transition ${
              activeTab === tab?.id
                ? 'bg-primary/10 text-primary border-b-2 border-primary' :'text-muted-foreground hover:text-foreground hover:bg-muted'
            }`}
          >
            <Icon name={tab?.icon} size={16} />
            <span className="text-sm font-medium hidden sm:inline">{tab?.name}</span>
          </button>
        ))}
      </div>
      <div className="p-6">
        {activeTab === 'preferences' && renderPreferencesTab()}
        {activeTab === 'accommodation' && renderAccommodationTab()}
        {activeTab === 'activities' && renderActivitiesTab()}
        {activeTab === 'logistics' && renderLogisticsTab()}
      </div>
      <div className="p-6 border-t border-border bg-muted/30">
        <Button
          variant="default"
          fullWidth
          onClick={() => onCustomize(customization)}
          className="bg-accent hover:bg-accent/90 text-accent-foreground"
        >
          <Icon name="Compass" size={16} className="mr-2" />
          Generate Custom Pilgrimage
        </Button>
      </div>
    </div>
  );
};

export default CustomizationPanel;