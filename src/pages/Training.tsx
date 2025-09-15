import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { 
  GraduationCap, 
  Users, 
  Clock, 
  Award,
  BookOpen,
  Video,
  FileText,
  CheckCircle,
  Calendar,
  Search,
  Filter,
  Plus,
  Play,
  Download
} from 'lucide-react';

export const Training: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'programs' | 'my-training'>('programs');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  // Mock training data
  const trainingPrograms = [
    {
      id: 'training-1',
      title: 'Physical Disability Awareness and Support',
      description: 'Comprehensive training on understanding and supporting students with physical disabilities including cerebral palsy, spina bifida, and mobility impairments.',
      category: 'disability-awareness',
      duration: 4,
      format: 'hybrid',
      certificationRequired: true,
      targetRoles: ['teacher', 'aide', 'admin'],
      prerequisites: [],
      scheduledDates: ['2025-02-15T09:00:00Z', '2025-03-15T09:00:00Z'],
      maxParticipants: 25,
      enrolled: 18,
      rating: 4.8
    },
    {
      id: 'training-2',
      title: 'Assistive Technology Implementation',
      description: 'Hands-on training for implementing and maintaining assistive technology devices including switches, communication devices, and adaptive keyboards.',
      category: 'assistive-technology',
      duration: 6,
      format: 'in-person',
      certificationRequired: true,
      targetRoles: ['teacher', 'therapist', 'tech-support'],
      prerequisites: ['Basic computer skills'],
      scheduledDates: ['2025-02-20T10:00:00Z'],
      maxParticipants: 15,
      enrolled: 12,
      rating: 4.9
    },
    {
      id: 'training-3',
      title: 'Emergency Response for Students with Physical Disabilities',
      description: 'Critical training on emergency procedures, evacuation protocols, and medical response for students with physical disabilities.',
      category: 'emergency-procedures',
      duration: 3,
      format: 'in-person',
      certificationRequired: true,
      targetRoles: ['teacher', 'aide', 'admin', 'security'],
      prerequisites: ['First Aid/CPR certification'],
      scheduledDates: ['2025-02-10T13:00:00Z', '2025-02-25T13:00:00Z'],
      maxParticipants: 20,
      enrolled: 15,
      rating: 4.7
    },
    {
      id: 'training-4',
      title: 'IEP Compliance and Documentation',
      description: 'Essential training on IDEA compliance, IEP development, and proper documentation for students with physical disabilities.',
      category: 'compliance',
      duration: 5,
      format: 'online',
      certificationRequired: true,
      targetRoles: ['teacher', 'admin', 'therapist'],
      prerequisites: [],
      scheduledDates: ['2025-02-01T00:00:00Z'], // Self-paced online
      maxParticipants: null,
      enrolled: 45,
      rating: 4.6
    }
  ];

  const myTraining = [
    {
      id: 'my-1',
      userId: user?.id,
      trainingId: 'training-1',
      enrollmentDate: '2025-01-10T00:00:00Z',
      completionDate: '2025-01-15T00:00:00Z',
      status: 'completed',
      score: 92,
      certificateUrl: '/certificates/disability-awareness-cert.pdf',
      expirationDate: '2026-01-15T00:00:00Z'
    },
    {
      id: 'my-2',
      userId: user?.id,
      trainingId: 'training-2',
      enrollmentDate: '2025-01-20T00:00:00Z',
      status: 'enrolled',
      score: null,
      certificateUrl: null,
      expirationDate: null
    },
    {
      id: 'my-3',
      userId: user?.id,
      trainingId: 'training-4',
      enrollmentDate: '2025-01-05T00:00:00Z',
      status: 'in-progress',
      score: null,
      certificateUrl: null,
      expirationDate: null
    }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'disability-awareness': return 'bg-blue-100 text-blue-800';
      case 'assistive-technology': return 'bg-green-100 text-green-800';
      case 'emergency-procedures': return 'bg-red-100 text-red-800';
      case 'compliance': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getFormatIcon = (format: string) => {
    switch (format) {
      case 'online': return <Video className="h-4 w-4 text-blue-500" />;
      case 'in-person': return <Users className="h-4 w-4 text-green-500" />;
      case 'hybrid': return <BookOpen className="h-4 w-4 text-purple-500" />;
      default: return <FileText className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'enrolled': return 'bg-yellow-100 text-yellow-800';
      case 'expired': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredPrograms = trainingPrograms.filter(program => {
    const matchesSearch = program.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         program.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || program.category === categoryFilter;
    const matchesRole = program.targetRoles.includes(user?.role || '');
    return matchesSearch && matchesCategory && matchesRole;
  });

  const myTrainingWithDetails = myTraining.map(training => {
    const program = trainingPrograms.find(p => p.id === training.trainingId);
    return { ...training, program };
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Professional Development</h1>
              <p className="text-gray-600">Training programs for supporting physically challenged students</p>
            </div>
            {(user?.role === 'admin') && (
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Create Program
              </button>
            )}
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Available Programs</p>
                <p className="text-3xl font-bold text-gray-900">{trainingPrograms.length}</p>
              </div>
              <GraduationCap className="h-8 w-8 text-blue-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">My Completed</p>
                <p className="text-3xl font-bold text-gray-900">
                  {myTraining.filter(t => t.status === 'completed').length}
                </p>
              </div>
              <Award className="h-8 w-8 text-green-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">In Progress</p>
                <p className="text-3xl font-bold text-gray-900">
                  {myTraining.filter(t => t.status === 'in-progress').length}
                </p>
              </div>
              <Clock className="h-8 w-8 text-yellow-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Certificates</p>
                <p className="text-3xl font-bold text-gray-900">
                  {myTraining.filter(t => t.certificateUrl).length}
                </p>
              </div>
              <FileText className="h-8 w-8 text-purple-600" />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('programs')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'programs'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Available Programs ({filteredPrograms.length})
              </button>
              <button
                onClick={() => setActiveTab('my-training')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'my-training'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                My Training ({myTraining.length})
              </button>
            </nav>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search training programs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            {activeTab === 'programs' && (
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Categories</option>
                <option value="disability-awareness">Disability Awareness</option>
                <option value="assistive-technology">Assistive Technology</option>
                <option value="emergency-procedures">Emergency Procedures</option>
                <option value="compliance">Compliance</option>
              </select>
            )}
          </div>
        </div>

        {/* Training Programs Tab */}
        {activeTab === 'programs' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredPrograms.map((program) => (
              <div key={program.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{program.title}</h3>
                    <p className="text-sm text-gray-600 mb-3">{program.description}</p>
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`text-xs px-2 py-1 rounded-full ${getCategoryColor(program.category)}`}>
                        {program.category.replace('-', ' ')}
                      </span>
                      <div className="flex items-center gap-1">
                        {getFormatIcon(program.format)}
                        <span className="text-xs text-gray-600 capitalize">{program.format}</span>
                      </div>
                    </div>
                  </div>
                  {program.certificationRequired && (
                    <Award className="h-5 w-5 text-yellow-500" />
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                  <div>
                    <p className="text-gray-600">Duration</p>
                    <p className="font-medium">{program.duration} hours</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Enrolled</p>
                    <p className="font-medium">
                      {program.enrolled}{program.maxParticipants ? `/${program.maxParticipants}` : ''}
                    </p>
                  </div>
                </div>

                {program.scheduledDates.length > 0 && (
                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">Upcoming Sessions</p>
                    <div className="space-y-1">
                      {program.scheduledDates.slice(0, 2).map((date, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm text-gray-600">
                          <Calendar className="h-4 w-4" />
                          {new Date(date).toLocaleDateString()} at {new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {program.prerequisites.length > 0 && (
                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-700 mb-1">Prerequisites</p>
                    <ul className="text-sm text-gray-600">
                      {program.prerequisites.map((prereq, index) => (
                        <li key={index}>• {prereq}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(program.rating) ? 'text-yellow-400' : 'text-gray-300'
                        }`}
                      >
                        ★
                      </div>
                    ))}
                    <span className="text-sm text-gray-600 ml-1">{program.rating}</span>
                  </div>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors text-sm">
                    Enroll Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* My Training Tab */}
        {activeTab === 'my-training' && (
          <div className="space-y-6">
            {myTrainingWithDetails.map((training) => (
              <div key={training.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {training.program?.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3">{training.program?.description}</p>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(training.status)}`}>
                        {training.status.replace('-', ' ')}
                      </span>
                      {training.program && (
                        <span className={`text-xs px-2 py-1 rounded-full ${getCategoryColor(training.program.category)}`}>
                          {training.program.category.replace('-', ' ')}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    {training.score && (
                      <div className="mb-2">
                        <p className="text-sm font-medium text-gray-700">Score</p>
                        <p className="text-2xl font-bold text-green-600">{training.score}%</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 text-sm">
                  <div>
                    <p className="text-gray-600">Enrolled</p>
                    <p className="font-medium">{new Date(training.enrollmentDate).toLocaleDateString()}</p>
                  </div>
                  {training.completionDate && (
                    <div>
                      <p className="text-gray-600">Completed</p>
                      <p className="font-medium">{new Date(training.completionDate).toLocaleDateString()}</p>
                    </div>
                  )}
                  {training.expirationDate && (
                    <div>
                      <p className="text-gray-600">Expires</p>
                      <p className="font-medium">{new Date(training.expirationDate).toLocaleDateString()}</p>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    {training.status === 'in-progress' && (
                      <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors text-sm">
                        <Play className="h-4 w-4" />
                        Continue Training
                      </button>
                    )}
                    {training.certificateUrl && (
                      <a
                        href={training.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors text-sm"
                      >
                        <Download className="h-4 w-4" />
                        Download Certificate
                      </a>
                    )}
                  </div>
                  {training.status === 'completed' && (
                    <div className="flex items-center gap-2 text-green-600">
                      <CheckCircle className="h-5 w-5" />
                      <span className="text-sm font-medium">Completed</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};