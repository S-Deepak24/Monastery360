import React, { useState } from 'react';

import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const SpiritualQuiz = ({ isOpen, onClose, onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({
    experience: '',
    interests: [],
    travelStyle: '',
    physicalLevel: '',
    timeAvailable: '',
    groupSize: '',
    spiritualGoals: []
  });

  const questions = [
    {
      id: 'experience',
      title: 'What is your meditation experience level?',
      type: 'single',
      options: [
        { value: 'beginner', label: 'Complete beginner', description: 'New to meditation and Buddhist practices' },
        { value: 'some', label: 'Some experience', description: 'Practiced occasionally, familiar with basics' },
        { value: 'regular', label: 'Regular practitioner', description: 'Daily or weekly meditation practice' },
        { value: 'advanced', label: 'Advanced practitioner', description: 'Deep understanding of Buddhist philosophy' }
      ]
    },
    {
      id: 'interests',
      title: 'What aspects of monastery life interest you most?',
      type: 'multiple',
      options: [
        { value: 'architecture', label: 'Historical Architecture', description: 'Ancient buildings and artistic details' },
        { value: 'ceremonies', label: 'Religious Ceremonies', description: 'Prayers, festivals, and rituals' },
        { value: 'meditation', label: 'Meditation Practice', description: 'Silent contemplation and mindfulness' },
        { value: 'philosophy', label: 'Buddhist Philosophy', description: 'Teachings and philosophical discussions' },
        { value: 'culture', label: 'Local Culture', description: 'Traditional way of life and customs' },
        { value: 'nature', label: 'Natural Setting', description: 'Mountain views and peaceful environment' }
      ]
    },
    {
      id: 'travelStyle',
      title: 'How do you prefer to travel?',
      type: 'single',
      options: [
        { value: 'independent', label: 'Independent Explorer', description: 'Self-guided with minimal structure' },
        { value: 'guided', label: 'Guided Experience', description: 'With knowledgeable local guides' },
        { value: 'retreat', label: 'Retreat Style', description: 'Structured spiritual program' },
        { value: 'cultural', label: 'Cultural Immersion', description: 'Living with local communities' }
      ]
    },
    {
      id: 'physicalLevel',
      title: 'What is your physical fitness level?',
      type: 'single',
      options: [
        { value: 'low', label: 'Prefer easy access', description: 'Minimal walking, accessible by vehicle' },
        { value: 'moderate', label: 'Moderate hiking', description: 'Comfortable with 1-2 hour treks' },
        { value: 'high', label: 'Challenging treks', description: 'Enjoy difficult mountain hikes' },
        { value: 'extreme', label: 'Adventure seeker', description: 'Multi-day trekking expeditions' }
      ]
    }
  ];

  const handleAnswerChange = (questionId, value, isMultiple = false) => {
    if (isMultiple) {
      const currentAnswers = answers?.[questionId] || [];
      const newAnswers = currentAnswers?.includes(value)
        ? currentAnswers?.filter(a => a !== value)
        : [...currentAnswers, value];
      setAnswers(prev => ({ ...prev, [questionId]: newAnswers }));
    } else {
      setAnswers(prev => ({ ...prev, [questionId]: value }));
    }
  };

  const handleNext = () => {
    if (currentStep < questions?.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Complete quiz and generate recommendations
      const recommendations = generateRecommendations(answers);
      onComplete(recommendations);
      onClose();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const generateRecommendations = (userAnswers) => {
    // Mock recommendation logic based on answers
    const recommendations = [
      {
        monastery: 'Rumtek Monastery',
        matchScore: 95,
        reasons: ['Perfect for your experience level', 'Excellent guided tours available', 'Rich philosophical teachings']
      },
      {
        monastery: 'Pemayangtse Monastery',
        matchScore: 88,
        reasons: ['Beautiful architecture matches your interests', 'Moderate accessibility', 'Active ceremony schedule']
      },
      {
        monastery: 'Dubdi Monastery',
        matchScore: 82,
        reasons: ['Peaceful meditation environment', 'Historical significance', 'Challenging but rewarding trek']
      }
    ];
    return recommendations;
  };

  const currentQuestion = questions?.[currentStep];
  const canProceed = currentQuestion?.type === 'multiple' 
    ? answers?.[currentQuestion?.id]?.length > 0
    : answers?.[currentQuestion?.id];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-card rounded-xl monastery-shadow max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-heading font-bold text-xl text-card-foreground">
                Spiritual Compatibility Quiz
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Find monasteries that match your spiritual journey
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              iconName="X"
              iconSize={20}
            />
          </div>
          
          {/* Progress Bar */}
          <div className="mt-4">
            <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
              <span>Question {currentStep + 1} of {questions?.length}</span>
              <span>{Math.round(((currentStep + 1) / questions?.length) * 100)}% complete</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="bg-primary rounded-full h-2 monastery-transition"
                style={{ width: `${((currentStep + 1) / questions?.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Question Content */}
        <div className="p-6">
          <h3 className="font-heading font-semibold text-lg text-card-foreground mb-6">
            {currentQuestion?.title}
          </h3>

          <div className="space-y-3">
            {currentQuestion?.options?.map((option) => (
              <div key={option?.value}>
                {currentQuestion?.type === 'single' ? (
                  <button
                    onClick={() => handleAnswerChange(currentQuestion?.id, option?.value)}
                    className={`w-full text-left p-4 rounded-lg border monastery-transition ${
                      answers?.[currentQuestion?.id] === option?.value
                        ? 'border-primary bg-primary/10 text-primary' :'border-border hover:border-primary/50 hover:bg-muted'
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`w-4 h-4 rounded-full border-2 mt-0.5 ${
                        answers?.[currentQuestion?.id] === option?.value
                          ? 'border-primary bg-primary' :'border-muted-foreground'
                      }`}>
                        {answers?.[currentQuestion?.id] === option?.value && (
                          <div className="w-full h-full rounded-full bg-white scale-50" />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{option?.label}</p>
                        <p className="text-sm text-muted-foreground mt-1">{option?.description}</p>
                      </div>
                    </div>
                  </button>
                ) : (
                  <div className="p-4 rounded-lg border border-border hover:border-primary/50 hover:bg-muted monastery-transition">
                    <Checkbox
                      label={option?.label}
                      description={option?.description}
                      checked={answers?.[currentQuestion?.id]?.includes(option?.value) || false}
                      onChange={(e) => handleAnswerChange(currentQuestion?.id, option?.value, true)}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-border">
          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 0}
              iconName="ChevronLeft"
              iconPosition="left"
            >
              Previous
            </Button>
            <Button
              variant="default"
              onClick={handleNext}
              disabled={!canProceed}
              iconName={currentStep === questions?.length - 1 ? "Check" : "ChevronRight"}
              iconPosition="right"
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {currentStep === questions?.length - 1 ? 'Get Recommendations' : 'Next'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpiritualQuiz;