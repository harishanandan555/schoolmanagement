import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useRoleBasedData } from '../hooks/useRoleBasedData';
import { 
  Stethoscope, 
  Calendar, 
  Clock, 
  User, 
  TrendingUp,
  FileText,
  Plus,
  Search,
  Filter,
  CheckCircle,
  AlertCircle,
  Activity,
  Target,
  Users,
  MapPin
} from 'lucide-react';

export const Therapy: React.FC = () => {
  const { user } = useAuth();
  const { therapySessions, students, users } = useRoleBasedData();
  const [selectedSession, setSelectedSession] = useState<string | null>(null);
  const [filterType, setFilterType] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSessions = therapySessions.filter(session => {
    const student = students.find(s => s.id === session.studentId);
    const therapist = users.find(u => u.id === session.therapistId);
    
    const matchesSearch = student && 
      `${student.firstName} ${student.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      therapist && `${therapist.firstName} ${therapist.lastName}`.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = filterType === 'all' || session.type === filterType;
    
    return matchesSearch && matchesType;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'scheduled': return <Clock className="h-5 w-5 text-blue-500" />;
      case 'cancelled': return <AlertCircle className="h-5 w-5 text-red-500" />;
      case 'no-show': return <AlertCircle className="h-5 w-5 text-orange-500" />;
      default: return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const getTherapyTypeColor = (type: string) => {
    switch (type) {
      case 'physical': return 'bg-blue-100 text-blue-800';
      case 'occupational': return 'bg-green-100 text-green-800';
      case 'speech': return 'bg-purple-100 text-purple-800';
      case 'behavioral': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const upcomingSessions = therapySessions.filter(session => 
    session.status === 'scheduled' && new Date(session.scheduledDate) > new Date()
  ).slice(0, 5);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Therapy Management</h1>
              <p className="text-gray-600">Physical, occupational, speech, and behavioral therapy sessions</p>
            </div>
            {(user?.role === 'admin' || user?.role === 'therapist') && (
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Schedule Session
              </button>
            )}
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Sessions</p>
                <p className="text-3xl font-bold text-gray-900">{therapySessions.length}</p>
              </div>
              <Stethoscope className="h-8 w-8 text-blue-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <p className="text-3xl font-bold text-gray-900">
                  {therapySessions.filter(s => s.status === 'completed').length}
                </p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Upcoming</p>
                <p className="text-3xl font-bold text-gray-900">
                  {therapySessions.filter(s => s.status === 'scheduled').length}
                </p>
              </div>
              <Calendar className="h-8 w-8 text-purple-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Students</p>
                <p className="text-3xl font-bold text-gray-900">
                  {new Set(therapySessions.map(s => s.studentId)).size}
                </p>
              </div>
              <Users className="h-8 w-8 text-orange-600" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sessions List */}
          <div className="lg:col-span-2">
            {/* Search and Filters */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by student or therapist name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">All Types</option>
                  <option value="physical">Physical Therapy</option>
                  <option value="occupational">Occupational Therapy</option>
                  <option value="speech">Speech Therapy</option>
                  <option value="behavioral">Behavioral Therapy</option>
                </select>
              </div>
            </div>

            {/* Sessions */}
            <div className="space-y-4">
              {filteredSessions.map((session) => {
                const student = students.find(s => s.id === session.studentId);
                const therapist = users.find(u => u.id === session.therapistId);

                return (
                  <div key={session.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-gray-100 rounded-lg">
                          <Stethoscope className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">
                            {student?.firstName} {student?.lastName}
                          </h3>
                          <p className="text-sm text-gray-600">
                            with {therapist?.firstName} {therapist?.lastName}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className={`text-xs px-2 py-1 rounded-full ${getTherapyTypeColor(session.type)}`}>
                              {session.type} therapy
                            </span>
                            {getStatusIcon(session.status)}
                            <span className="text-sm text-gray-600 capitalize">{session.status}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">
                          {new Date(session.scheduledDate).toLocaleDateString()}
                        </p>
                        <p className="text-sm text-gray-600">
                          {new Date(session.scheduledDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">{session.duration} minutes</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <h4 className="text-sm font-medium text-gray-700 mb-2">Session Goals</h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {session.goals.map((goal, index) => (
                            <li key={index} className="flex items-center gap-2">
                              <Target className="h-3 w-3 text-blue-500" />
                              {goal}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-gray-700 mb-2">Location</h4>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <MapPin className="h-4 w-4" />
                          {session.location}
                        </div>
                      </div>
                    </div>

                    {session.status === 'completed' && session.progress && (
                      <div className="bg-green-50 p-4 rounded-lg mb-4">
                        <h4 className="text-sm font-medium text-green-800 mb-2">Session Progress</h4>
                        <p className="text-sm text-green-700">{session.progress}</p>
                      </div>
                    )}

                    {session.homeExercises && session.homeExercises.length > 0 && (
                      <div className="bg-blue-50 p-4 rounded-lg mb-4">
                        <h4 className="text-sm font-medium text-blue-800 mb-2">Home Exercises</h4>
                        <ul className="text-sm text-blue-700 space-y-1">
                          {session.homeExercises.map((exercise, index) => (
                            <li key={index} className="flex items-center gap-2">
                              <Activity className="h-3 w-3" />
                              {exercise}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="flex gap-2">
                      <button 
                        onClick={() => setSelectedSession(session.id)}
                        className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors text-sm"
                      >
                        <FileText className="h-4 w-4" />
                        View Details
                      </button>
                      {(user?.role === 'admin' || user?.role === 'therapist') && (
                        <button className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors text-sm">
                          Edit Session
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Sessions */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Sessions</h3>
              <div className="space-y-3">
                {upcomingSessions.map((session) => {
                  const student = students.find(s => s.id === session.studentId);
                  return (
                    <div key={session.id} className="p-3 border border-gray-200 rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-medium text-gray-900 text-sm">
                          {student?.firstName} {student?.lastName}
                        </h4>
                        <span className={`text-xs px-2 py-1 rounded-full ${getTherapyTypeColor(session.type)}`}>
                          {session.type}
                        </span>
                      </div>
                      <div className="text-xs text-gray-600 space-y-1">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(session.scheduledDate).toLocaleDateString()}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {new Date(session.scheduledDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {session.location}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Therapy Types */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Therapy Types</h3>
              <div className="space-y-2">
                {[
                  { type: 'physical', label: 'Physical Therapy', count: therapySessions.filter(s => s.type === 'physical').length },
                  { type: 'occupational', label: 'Occupational Therapy', count: therapySessions.filter(s => s.type === 'occupational').length },
                  { type: 'speech', label: 'Speech Therapy', count: therapySessions.filter(s => s.type === 'speech').length },
                  { type: 'behavioral', label: 'Behavioral Therapy', count: therapySessions.filter(s => s.type === 'behavioral').length }
                ].map(({ type, label, count }) => (
                  <div key={type} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded ${getTherapyTypeColor(type).split(' ')[0]}`}></div>
                      <span className="text-sm text-gray-700">{label}</span>
                    </div>
                    <span className="text-sm font-medium text-gray-900">{count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};