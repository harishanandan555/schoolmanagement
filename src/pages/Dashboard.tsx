import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useRoleBasedData } from '../hooks/useRoleBasedData';
import { 
  Users, 
  BookOpen, 
  MessageSquare, 
  TrendingUp, 
  Calendar,
  Bell,
  CheckCircle,
  AlertTriangle,
  Clock,
  Award
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { students, ieps, messages, events, progressEntries, users } = useRoleBasedData();

  if (!user) return null;

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const renderAdminDashboard = () => (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-8 rounded-3xl shadow-soft border border-neutral-200 hover:shadow-medium transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-600 mb-2">Total Students</p>
              <p className="text-4xl font-bold text-neutral-900">{students.length}</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl">
              <Users className="h-8 w-8 text-primary-600" />
            </div>
          </div>
          <p className="text-sm text-accent-600 mt-4 font-medium">↑ 12% from last month</p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-soft border border-neutral-200 hover:shadow-medium transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-600 mb-2">Active IEPs</p>
              <p className="text-4xl font-bold text-neutral-900">{ieps.filter(iep => iep.status === 'active').length}</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-accent-100 to-accent-200 rounded-2xl">
              <BookOpen className="h-8 w-8 text-accent-600" />
            </div>
          </div>
          <p className="text-sm text-primary-600 mt-4 font-medium">All up to date</p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-soft border border-neutral-200 hover:shadow-medium transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-600 mb-2">Messages</p>
              <p className="text-4xl font-bold text-neutral-900">{messages.length}</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-secondary-100 to-secondary-200 rounded-2xl">
              <MessageSquare className="h-8 w-8 text-secondary-600" />
            </div>
          </div>
          <p className="text-sm text-orange-600 mt-4 font-medium">3 unread</p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-soft border border-neutral-200 hover:shadow-medium transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-600 mb-2">Compliance</p>
              <p className="text-4xl font-bold text-neutral-900">98%</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-accent-100 to-accent-200 rounded-2xl">
              <CheckCircle className="h-8 w-8 text-accent-500" />
            </div>
          </div>
          <p className="text-sm text-accent-600 mt-4 font-medium">Excellent rating</p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl shadow-soft border border-neutral-200">
          <div className="p-8 border-b border-neutral-200">
            <h3 className="text-2xl font-semibold text-neutral-900">Recent IEP Updates</h3>
          </div>
          <div className="p-8 space-y-6">
            {ieps.slice(0, 3).map((iep) => {
              const student = students.find(s => s.id === iep.studentId);
              return (
                <div key={iep.id} className="flex items-center gap-5 p-4 rounded-2xl hover:bg-neutral-50 transition-colors">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl flex items-center justify-center">
                    <BookOpen className="h-6 w-6 text-primary-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-neutral-900 text-lg">
                      {student?.firstName} {student?.lastName}
                    </p>
                    <p className="text-neutral-600">
                      IEP updated • {iep.goals.length} active goals
                    </p>
                  </div>
                  <span className="text-sm bg-accent-100 text-accent-800 px-3 py-1 rounded-full font-medium">
                    {iep.status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-soft border border-neutral-200">
          <div className="p-8 border-b border-neutral-200">
            <h3 className="text-2xl font-semibold text-neutral-900">Upcoming Events</h3>
          </div>
          <div className="p-8 space-y-6">
            {events.filter(e => e.status === 'scheduled').slice(0, 3).map((event) => (
              <div key={event.id} className="flex items-center gap-5 p-4 rounded-2xl hover:bg-neutral-50 transition-colors">
                <div className="w-12 h-12 bg-gradient-to-br from-secondary-100 to-secondary-200 rounded-2xl flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-secondary-600" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-neutral-900 text-lg">{event.title}</p>
                  <p className="text-neutral-600">
                    {new Date(event.startDate).toLocaleDateString()} at{' '}
                    {new Date(event.startDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
                <span className="text-sm bg-primary-100 text-primary-800 px-3 py-1 rounded-full font-medium">
                  {event.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderParentDashboard = () => {
    const myChildren = students.filter(student => 
      student.parentIds.includes(user.id)
    );

    return (
      <div className="space-y-6">
        {/* Children Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {myChildren.map((child) => {
            const iep = ieps.find(i => i.studentId === child.id);
            const avgProgress = iep ? Math.round(iep.goals.reduce((sum, goal) => sum + goal.progress, 0) / iep.goals.length) : 0;
            
            return (
              <div key={child.id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <div className="flex items-center gap-4 mb-4">
                  {child.avatar ? (
                    <img
                      src={child.avatar}
                      alt={`${child.firstName} ${child.lastName}`}
                      className="h-12 w-12 rounded-full object-cover"
                    />
                  ) : (
                    <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 font-medium">
                        {child.firstName[0]}{child.lastName[0]}
                      </span>
                    </div>
                  )}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {child.firstName} {child.lastName}
                    </h3>
                    <p className="text-sm text-gray-600">{child.gradeLevel}</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Overall Progress</span>
                    <span className="text-sm font-medium text-gray-900">{avgProgress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full" 
                      style={{ width: `${avgProgress}%` }}
                    ></div>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">
                      {iep?.goals.length || 0} Active Goals
                    </span>
                    <span className="text-green-600">
                      {iep?.goals.filter(g => g.status === 'achieved').length || 0} Completed
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Recent Messages and Notifications */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Recent Messages</h3>
            </div>
            <div className="p-6 space-y-4">
              {messages.slice(0, 3)
                .map((message) => {
                  const sender = users.find(u => u.id === message.senderId);
                  return (
                    <div key={message.id} className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                        <MessageSquare className="h-4 w-4 text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{message.subject}</p>
                        <p className="text-sm text-gray-600">
                          From: {sender?.firstName} {sender?.lastName}
                        </p>
                        <p className="text-xs text-gray-500">
                          {new Date(message.timestamp).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Upcoming Events</h3>
            </div>
            <div className="p-6 space-y-4">
              {events.filter(event => event.status === 'scheduled').slice(0, 3)
                .map((event) => (
                  <div key={event.id} className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <Calendar className="h-4 w-4 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{event.title}</p>
                      <p className="text-sm text-gray-600">
                        {new Date(event.startDate).toLocaleDateString()} at{' '}
                        {new Date(event.startDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderStudentDashboard = () => {
    const myProgress = progressEntries.filter(entry => entry.studentId === user.id);
    const myIEP = ieps.find(iep => iep.studentId === user.id);
    
    return (
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-8 rounded-3xl shadow-lg">
          <h2 className="text-2xl font-bold mb-2">Welcome back, {user.firstName}! 🎉</h2>
          <p className="text-blue-100">Ready to continue your learning journey today?</p>
        </div>

        {/* Progress Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-soft border border-gray-200 hover:shadow-medium transition-all">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Learning Streak</h3>
              <Award className="h-6 w-6 text-yellow-500" />
            </div>
            <p className="text-3xl font-bold text-gray-900">7</p>
            <p className="text-sm text-gray-600">days in a row!</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-soft border border-gray-200 hover:shadow-medium transition-all">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Points Earned</h3>
              <TrendingUp className="h-6 w-6 text-green-500" />
            </div>
            <p className="text-3xl font-bold text-gray-900">1,250</p>
            <p className="text-sm text-gray-600">this month</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-soft border border-gray-200 hover:shadow-medium transition-all">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Goals Progress</h3>
              <CheckCircle className="h-6 w-6 text-blue-500" />
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {myIEP ? Math.round(myIEP.goals.reduce((sum, goal) => sum + goal.progress, 0) / myIEP.goals.length) : 0}%
            </p>
            <p className="text-sm text-gray-600">average progress</p>
          </div>
        </div>

        {/* Learning Activities */}
        <div className="bg-white rounded-2xl shadow-soft border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Today's Activities</h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Learning modules would come from role-based data */}
              {[].slice(0, 4).map((module) => (
                <div key={module.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow cursor-pointer">
                  <h4 className="font-medium text-gray-900 mb-2">{module.title}</h4>
                  <p className="text-sm text-gray-600 mb-3">{module.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                      {module.category}
                    </span>
                    <span className="text-xs text-gray-500">{module.estimatedDuration} min</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Progress */}
        <div className="bg-white rounded-2xl shadow-soft border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Recent Progress</h3>
          </div>
          <div className="p-6 space-y-4">
            {myProgress.slice(0, 3).map((entry) => (
              <div key={entry.id} className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="h-12 w-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{entry.goalTitle}</p>
                  <p className="text-sm text-gray-600 mb-2">{entry.notes}</p>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-300" 
                      style={{ width: `${entry.progress}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-full">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
            {getGreeting()}, {user.firstName}!
          </h1>
          <p className="text-lg text-gray-600 capitalize">
            {user.role} Dashboard
          </p>
        </div>

        {/* Role-specific Dashboard Content */}
        {user.role === 'parent' && renderParentDashboard()}
        {user.role === 'student' && renderStudentDashboard()}
        {(user.role === 'teacher' || user.role === 'therapist') && renderAdminDashboard()}
      </div>
    </div>
  );
};