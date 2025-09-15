import React, { useState } from 'react';
import { useMockData } from '../hooks/useMockData';
import { ChevronDown, ChevronRight, Users, GraduationCap, MessageSquare, BookOpen, TrendingUp, Calendar, FileText } from 'lucide-react';

interface CollapsibleSectionProps {
  title: string;
  icon: React.ReactNode;
  count: number;
  children: React.ReactNode;
}

const CollapsibleSection: React.FC<CollapsibleSectionProps> = ({ title, icon, count, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-gray-200 rounded-lg mb-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 flex items-center justify-between bg-gray-50 hover:bg-gray-100 transition-colors rounded-t-lg"
      >
        <div className="flex items-center gap-3">
          {icon}
          <span className="font-semibold text-gray-800">{title}</span>
          <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm font-medium">
            {count}
          </span>
        </div>
        {isOpen ? <ChevronDown className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
      </button>
      {isOpen && (
        <div className="p-4 bg-white rounded-b-lg">
          {children}
        </div>
      )}
    </div>
  );
};

export const MockDataViewer: React.FC = () => {
  const { data, isLoading } = useMockData();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading mock data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">InclusiveEd Mock Data</h1>
        <p className="text-gray-600 max-w-3xl mx-auto">
          Comprehensive mock data for the InclusiveEd platform, covering all aspects from user management to IEP tracking, 
          communication, learning modules, and progress analytics.
        </p>
      </div>

      <div className="grid gap-6">
        <CollapsibleSection 
          title="Users & Students" 
          icon={<Users className="h-5 w-5 text-blue-600" />}
          count={data.users.length + data.students.length}
        >
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold mb-2">Users ({data.users.length})</h4>
              <div className="space-y-2">
                {data.users.map(user => (
                  <div key={user.id} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      {user.firstName[0]}{user.lastName[0]}
                    </div>
                    <div>
                      <p className="font-medium">{user.firstName} {user.lastName}</p>
                      <p className="text-sm text-gray-600 capitalize">{user.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Students ({data.students.length})</h4>
              <div className="space-y-2">
                {data.students.map(student => (
                  <div key={student.id} className="p-2 bg-gray-50 rounded">
                    <p className="font-medium">{student.firstName} {student.lastName}</p>
                    <p className="text-sm text-gray-600">{student.gradeLevel}</p>
                    <p className="text-xs text-gray-500">{student.disabilities.join(', ')}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CollapsibleSection>

        <CollapsibleSection 
          title="IEPs & Goals" 
          icon={<GraduationCap className="h-5 w-5 text-green-600" />}
          count={data.ieps.length}
        >
          <div className="space-y-4">
            {data.ieps.map(iep => (
              <div key={iep.id} className="border border-gray-200 rounded p-4">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-semibold">Student: {data.students.find(s => s.id === iep.studentId)?.firstName} {data.students.find(s => s.id === iep.studentId)?.lastName}</h4>
                    <p className="text-sm text-gray-600">{iep.schoolYear} • {iep.status}</p>
                  </div>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm">
                    {iep.goals.length} goals
                  </span>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h5 className="font-medium mb-2">Goals</h5>
                    <div className="space-y-1">
                      {iep.goals.map(goal => (
                        <div key={goal.id} className="text-sm">
                          <span className="font-medium">{goal.title}</span>
                          <div className="flex items-center gap-2 mt-1">
                            <div className="w-20 bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-blue-600 h-2 rounded-full" 
                                style={{ width: `${goal.progress}%` }}
                              ></div>
                            </div>
                            <span className="text-xs text-gray-600">{goal.progress}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h5 className="font-medium mb-2">Services</h5>
                    <div className="space-y-1">
                      {iep.services.map(service => (
                        <p key={service.id} className="text-sm text-gray-600">
                          {service.type} - {service.frequency}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CollapsibleSection>

        <CollapsibleSection 
          title="Messages & Communication" 
          icon={<MessageSquare className="h-5 w-5 text-purple-600" />}
          count={data.messages.length}
        >
          <div className="space-y-3">
            {data.messages.map(message => (
              <div key={message.id} className="border border-gray-200 rounded p-3">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold">{message.subject}</h4>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    message.messageType === 'urgent' ? 'bg-red-100 text-red-800' :
                    message.messageType === 'progress-update' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {message.messageType}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2">
                  From: {data.users.find(u => u.id === message.senderId)?.firstName} {data.users.find(u => u.id === message.senderId)?.lastName}
                </p>
                <p className="text-sm">{message.content.substring(0, 150)}...</p>
              </div>
            ))}
          </div>
        </CollapsibleSection>

        <CollapsibleSection 
          title="Learning Modules" 
          icon={<BookOpen className="h-5 w-5 text-orange-600" />}
          count={data.learningModules.length}
        >
          <div className="grid md:grid-cols-2 gap-4">
            {data.learningModules.map(module => (
              <div key={module.id} className="border border-gray-200 rounded p-4">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-semibold">{module.title}</h4>
                  <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-xs">
                    {module.difficulty}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2">{module.description}</p>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>{module.activities.length} activities</span>
                  <span>{module.estimatedDuration} min</span>
                </div>
              </div>
            ))}
          </div>
        </CollapsibleSection>

        <CollapsibleSection 
          title="Progress Tracking" 
          icon={<TrendingUp className="h-5 w-5 text-teal-600" />}
          count={data.progressEntries.length}
        >
          <div className="space-y-3">
            {data.progressEntries.slice(0, 5).map(entry => (
              <div key={entry.id} className="border border-gray-200 rounded p-3">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold">
                    {data.students.find(s => s.id === entry.studentId)?.firstName} {data.students.find(s => s.id === entry.studentId)?.lastName}
                  </h4>
                  {entry.score && (
                    <span className="bg-teal-100 text-teal-800 px-2 py-1 rounded-full text-sm">
                      {entry.score}%
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-600">{entry.notes}</p>
                <p className="text-xs text-gray-500 mt-1">
                  Recorded by: {data.users.find(u => u.id === entry.recordedBy)?.firstName} {data.users.find(u => u.id === entry.recordedBy)?.lastName}
                </p>
              </div>
            ))}
          </div>
        </CollapsibleSection>

        <CollapsibleSection 
          title="Events & Calendar" 
          icon={<Calendar className="h-5 w-5 text-indigo-600" />}
          count={data.events.length}
        >
          <div className="space-y-3">
            {data.events.map(event => (
              <div key={event.id} className="border border-gray-200 rounded p-3">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold">{event.title}</h4>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    event.status === 'completed' ? 'bg-green-100 text-green-800' :
                    event.status === 'scheduled' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {event.status}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-1">{event.description}</p>
                <p className="text-xs text-gray-500">
                  {new Date(event.startDate).toLocaleDateString()} at {new Date(event.startDate).toLocaleTimeString()}
                </p>
              </div>
            ))}
          </div>
        </CollapsibleSection>

        <CollapsibleSection 
          title="Resources & Providers" 
          icon={<FileText className="h-5 w-5 text-pink-600" />}
          count={data.resources.length + data.serviceProviders.length}
        >
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold mb-2">Resources ({data.resources.length})</h4>
              <div className="space-y-2">
                {data.resources.map(resource => (
                  <div key={resource.id} className="p-2 bg-gray-50 rounded">
                    <p className="font-medium text-sm">{resource.title}</p>
                    <p className="text-xs text-gray-600">{resource.category}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Service Providers ({data.serviceProviders.length})</h4>
              <div className="space-y-2">
                {data.serviceProviders.map(provider => (
                  <div key={provider.id} className="p-2 bg-gray-50 rounded">
                    <p className="font-medium text-sm">{provider.name}</p>
                    <p className="text-xs text-gray-600">{provider.type} • {provider.city}, {provider.state}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CollapsibleSection>
      </div>
    </div>
  );
};