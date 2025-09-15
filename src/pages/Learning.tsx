import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useMockData } from '../hooks/useMockData';
import { 
  BookOpen, 
  Play, 
  Award, 
  Clock, 
  Target,
  CheckCircle,
  Star,
  Filter,
  Search,
  Gamepad2,
  Accessibility,
  Volume2,
  Eye,
  MousePointer
} from 'lucide-react';

export const Learning: React.FC = () => {
  const { user } = useAuth();
  const { data } = useMockData();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedModule, setSelectedModule] = useState<string | null>(null);

  const filteredModules = data.learningModules.filter(module => 
    selectedCategory === 'all' || module.category === selectedCategory
  );

  const getAccessibilityIcon = (feature: string) => {
    if (feature.includes('Switch')) return <MousePointer className="h-4 w-4 text-blue-500" />;
    if (feature.includes('Eye')) return <Eye className="h-4 w-4 text-green-500" />;
    if (feature.includes('Audio')) return <Volume2 className="h-4 w-4 text-purple-500" />;
    return <Accessibility className="h-4 w-4 text-orange-500" />;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'math': return '🔢';
      case 'reading': return '📚';
      case 'speech': return '🗣️';
      case 'social-skills': return '👥';
      case 'life-skills': return '🏠';
      default: return '📖';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Adaptive Learning</h1>
          <p className="text-gray-600">Accessible learning modules designed for physically challenged students</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Available Modules</p>
                <p className="text-3xl font-bold text-gray-900">{data.learningModules.length}</p>
              </div>
              <BookOpen className="h-8 w-8 text-blue-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <p className="text-3xl font-bold text-gray-900">12</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Points Earned</p>
                <p className="text-3xl font-bold text-gray-900">1,250</p>
              </div>
              <Star className="h-8 w-8 text-yellow-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Badges</p>
                <p className="text-3xl font-bold text-gray-900">8</p>
              </div>
              <Award className="h-8 w-8 text-purple-600" />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedCategory === 'all' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Categories
            </button>
            {['math', 'reading', 'speech', 'social-skills', 'life-skills'].map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                  selectedCategory === category 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span>{getCategoryIcon(category)}</span>
                {category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </button>
            ))}
          </div>
        </div>

        {/* Learning Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredModules.map((module) => (
            <div key={module.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
              {/* Module Header */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-2xl">
                      {getCategoryIcon(module.category)}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{module.title}</h3>
                      <span className={`text-xs px-2 py-1 rounded-full ${getDifficultyColor(module.difficulty)}`}>
                        {module.difficulty}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <Clock className="h-4 w-4" />
                    {module.estimatedDuration}m
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-4">{module.description}</p>

                {/* Accessibility Features */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Accessibility Features</h4>
                  <div className="flex flex-wrap gap-2">
                    {module.accessibilityFeatures.slice(0, 3).map((feature, index) => (
                      <div key={index} className="flex items-center gap-1 text-xs bg-gray-100 px-2 py-1 rounded">
                        {getAccessibilityIcon(feature)}
                        <span className="truncate max-w-24">{feature.split(' ')[0]}</span>
                      </div>
                    ))}
                    {module.accessibilityFeatures.length > 3 && (
                      <span className="text-xs text-gray-500">+{module.accessibilityFeatures.length - 3} more</span>
                    )}
                  </div>
                </div>

                {/* Module Stats */}
                <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                  <div className="text-center p-2 bg-gray-50 rounded">
                    <div className="font-semibold text-gray-900">{module.activities.length}</div>
                    <div className="text-gray-600">Activities</div>
                  </div>
                  <div className="text-center p-2 bg-gray-50 rounded">
                    <div className="font-semibold text-gray-900">{module.rewards.length}</div>
                    <div className="text-gray-600">Rewards</div>
                  </div>
                </div>

                {/* Prerequisites */}
                {module.prerequisites && module.prerequisites.length > 0 && (
                  <div className="mb-4">
                    <p className="text-xs text-gray-500">
                      Prerequisites: {module.prerequisites.length} module(s)
                    </p>
                  </div>
                )}

                {/* Action Button */}
                <button 
                  onClick={() => setSelectedModule(module.id)}
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                >
                  <Play className="h-4 w-4" />
                  Start Learning
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Module Detail Modal */}
        {selectedModule && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              {(() => {
                const module = data.learningModules.find(m => m.id === selectedModule);
                if (!module) return null;

                return (
                  <>
                    <div className="p-6 border-b border-gray-200">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center text-3xl">
                            {getCategoryIcon(module.category)}
                          </div>
                          <div>
                            <h2 className="text-2xl font-bold text-gray-900">{module.title}</h2>
                            <div className="flex items-center gap-2 mt-1">
                              <span className={`text-xs px-2 py-1 rounded-full ${getDifficultyColor(module.difficulty)}`}>
                                {module.difficulty}
                              </span>
                              <span className="text-sm text-gray-600 flex items-center gap-1">
                                <Clock className="h-4 w-4" />
                                {module.estimatedDuration} minutes
                              </span>
                            </div>
                          </div>
                        </div>
                        <button 
                          onClick={() => setSelectedModule(null)}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          ×
                        </button>
                      </div>
                    </div>

                    <div className="p-6">
                      <p className="text-gray-700 mb-6">{module.description}</p>

                      {/* Accessibility Features */}
                      <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">Accessibility Features</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {module.accessibilityFeatures.map((feature, index) => (
                            <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                              {getAccessibilityIcon(feature)}
                              <span className="text-sm text-gray-700">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Activities */}
                      <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">Activities ({module.activities.length})</h3>
                        <div className="space-y-3">
                          {module.activities.map((activity) => (
                            <div key={activity.id} className="border border-gray-200 rounded-lg p-4">
                              <div className="flex justify-between items-start mb-2">
                                <h4 className="font-medium text-gray-900">{activity.title}</h4>
                                <div className="flex items-center gap-2">
                                  <Gamepad2 className="h-4 w-4 text-blue-500" />
                                  <span className="text-sm text-gray-600">{activity.points} pts</span>
                                </div>
                              </div>
                              <p className="text-sm text-gray-600 mb-3">{activity.instructions}</p>
                              <div className="flex items-center gap-2">
                                <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                                  {activity.type}
                                </span>
                                <span className="text-xs text-gray-500">
                                  {activity.adaptations.length} adaptations available
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Rewards */}
                      <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">Rewards</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {module.rewards.map((reward) => (
                            <div key={reward.id} className="flex items-center gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                              <Award className="h-8 w-8 text-yellow-600" />
                              <div>
                                <p className="font-medium text-gray-900">{reward.name}</p>
                                <p className="text-sm text-gray-600">{reward.description}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <button 
                          onClick={() => setSelectedModule(null)}
                          className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                        >
                          Close
                        </button>
                        <button className="flex-1 bg-blue-600 text-white py-2 px-6 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                          <Play className="h-5 w-5" />
                          Start Module
                        </button>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        )}

        {/* Empty State */}
        {filteredModules.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No modules found</h3>
            <p className="text-gray-600">Try selecting a different category</p>
          </div>
        )}
      </div>
    </div>
  );
};