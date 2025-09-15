import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useRoleBasedData } from '../hooks/useRoleBasedData';
import { 
  Users, 
  Heart, 
  Clock, 
  CheckCircle,
  AlertTriangle,
  User,
  Phone,
  Mail,
  Calendar,
  MapPin,
  Search,
  Plus,
  Filter,
  Star,
  Shield
} from 'lucide-react';

export const Volunteers: React.FC = () => {
  const { user } = useAuth();
  const { students } = useRoleBasedData();
  const [activeTab, setActiveTab] = useState<'volunteers' | 'assignments'>('volunteers');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Mock volunteer data
  const volunteers = [
    {
      id: 'volunteer-1',
      firstName: 'Maria',
      lastName: 'Rodriguez',
      email: 'maria.rodriguez@email.com',
      phone: '(555) 123-4567',
      skills: ['Reading support', 'Spanish translation', 'Mobility assistance'],
      availability: {
        days: ['Monday', 'Wednesday', 'Friday'],
        timeSlots: ['9:00 AM - 12:00 PM', '1:00 PM - 3:00 PM']
      },
      backgroundCheckStatus: 'approved',
      backgroundCheckDate: '2024-08-15T00:00:00Z',
      trainingCompleted: ['Disability Awareness', 'Emergency Procedures'],
      assignedStudents: ['student-1'],
      status: 'active',
      joinDate: '2024-09-01T00:00:00Z',
      hoursVolunteered: 45,
      rating: 4.9
    },
    {
      id: 'volunteer-2',
      firstName: 'James',
      lastName: 'Thompson',
      email: 'james.thompson@email.com',
      phone: '(555) 234-5678',
      skills: ['Technology support', 'Assistive devices', 'Computer skills'],
      availability: {
        days: ['Tuesday', 'Thursday'],
        timeSlots: ['10:00 AM - 2:00 PM']
      },
      backgroundCheckStatus: 'approved',
      backgroundCheckDate: '2024-07-20T00:00:00Z',
      trainingCompleted: ['Assistive Technology', 'Student Privacy'],
      assignedStudents: ['student-2'],
      status: 'active',
      joinDate: '2024-08-15T00:00:00Z',
      hoursVolunteered: 32,
      rating: 4.8
    },
    {
      id: 'volunteer-3',
      firstName: 'Sarah',
      lastName: 'Chen',
      email: 'sarah.chen@email.com',
      phone: '(555) 345-6789',
      skills: ['Social interaction', 'Art therapy', 'Communication support'],
      availability: {
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        timeSlots: ['8:00 AM - 11:00 AM']
      },
      backgroundCheckStatus: 'pending',
      backgroundCheckDate: null,
      trainingCompleted: [],
      assignedStudents: [],
      status: 'inactive',
      joinDate: '2025-01-10T00:00:00Z',
      hoursVolunteered: 0,
      rating: null
    }
  ];

  const volunteerAssignments = [
    {
      id: 'assignment-1',
      volunteerId: 'volunteer-1',
      studentId: 'student-1',
      activityType: 'reading-support',
      schedule: 'Monday, Wednesday, Friday 10:00 AM - 11:00 AM',
      location: 'Library',
      supervisorId: 'teacher-1',
      startDate: '2024-09-15T00:00:00Z',
      status: 'active',
      notes: 'Focus on sight word recognition and phonics practice'
    },
    {
      id: 'assignment-2',
      volunteerId: 'volunteer-2',
      studentId: 'student-2',
      activityType: 'technology-help',
      schedule: 'Tuesday, Thursday 1:00 PM - 2:00 PM',
      location: 'Computer Lab',
      supervisorId: 'teacher-2',
      startDate: '2024-09-01T00:00:00Z',
      status: 'active',
      notes: 'Assist with adaptive keyboard and communication device'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'inactive': return 'bg-gray-100 text-gray-800';
      case 'suspended': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getBackgroundCheckColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'expired': return 'bg-orange-100 text-orange-800';
      case 'denied': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getActivityTypeIcon = (type: string) => {
    switch (type) {
      case 'reading-support': return '📚';
      case 'mobility-assistance': return '♿';
      case 'technology-help': return '💻';
      case 'social-interaction': return '👥';
      default: return '🤝';
    }
  };

  const filteredVolunteers = volunteers.filter(volunteer => {
    const matchesSearch = `${volunteer.firstName} ${volunteer.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         volunteer.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || volunteer.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const activeVolunteers = volunteers.filter(v => v.status === 'active').length;
  const totalHours = volunteers.reduce((sum, v) => sum + v.hoursVolunteered, 0);
  const pendingBackgroundChecks = volunteers.filter(v => v.backgroundCheckStatus === 'pending').length;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Volunteer Management</h1>
              <p className="text-gray-600">Community volunteers supporting physically challenged students</p>
            </div>
            {(user?.role === 'admin') && (
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Add Volunteer
              </button>
            )}
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Volunteers</p>
                <p className="text-3xl font-bold text-gray-900">{activeVolunteers}</p>
              </div>
              <Users className="h-8 w-8 text-blue-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Hours</p>
                <p className="text-3xl font-bold text-gray-900">{totalHours}</p>
              </div>
              <Clock className="h-8 w-8 text-green-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Assignments</p>
                <p className="text-3xl font-bold text-gray-900">{volunteerAssignments.filter(a => a.status === 'active').length}</p>
              </div>
              <Heart className="h-8 w-8 text-red-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending Checks</p>
                <p className="text-3xl font-bold text-gray-900">{pendingBackgroundChecks}</p>
              </div>
              <Shield className="h-8 w-8 text-orange-600" />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('volunteers')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'volunteers'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Volunteers ({volunteers.length})
              </button>
              <button
                onClick={() => setActiveTab('assignments')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'assignments'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Assignments ({volunteerAssignments.length})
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
                placeholder={activeTab === 'volunteers' ? "Search volunteers..." : "Search assignments..."}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            {activeTab === 'volunteers' && (
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="suspended">Suspended</option>
              </select>
            )}
          </div>
        </div>

        {/* Volunteers Tab */}
        {activeTab === 'volunteers' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVolunteers.map((volunteer) => (
              <div key={volunteer.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <User className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {volunteer.firstName} {volunteer.lastName}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(volunteer.status)}`}>
                          {volunteer.status}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded-full ${getBackgroundCheckColor(volunteer.backgroundCheckStatus)}`}>
                          {volunteer.backgroundCheckStatus}
                        </span>
                      </div>
                    </div>
                  </div>
                  {volunteer.rating && (
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600">{volunteer.rating}</span>
                    </div>
                  )}
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Phone className="h-4 w-4" />
                    {volunteer.phone}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Mail className="h-4 w-4" />
                    {volunteer.email}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="h-4 w-4" />
                    {volunteer.hoursVolunteered} hours volunteered
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Skills</h4>
                  <div className="flex flex-wrap gap-1">
                    {volunteer.skills.map((skill, index) => (
                      <span key={index} className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Availability</h4>
                  <div className="text-xs text-gray-600">
                    <p>{volunteer.availability.days.join(', ')}</p>
                    <p>{volunteer.availability.timeSlots.join(', ')}</p>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Training Completed</h4>
                  <div className="flex flex-wrap gap-1">
                    {volunteer.trainingCompleted.map((training, index) => (
                      <span key={index} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                        {training}
                      </span>
                    ))}
                    {volunteer.trainingCompleted.length === 0 && (
                      <span className="text-xs text-gray-500">No training completed</span>
                    )}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 bg-blue-600 text-white py-2 px-3 rounded hover:bg-blue-700 transition-colors text-sm">
                    View Profile
                  </button>
                  {volunteer.status === 'active' && (
                    <button className="px-3 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors text-sm">
                      Assign
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Assignments Tab */}
        {activeTab === 'assignments' && (
          <div className="space-y-6">
            {volunteerAssignments.map((assignment) => {
              const volunteer = volunteers.find(v => v.id === assignment.volunteerId);
              const student = students.find(s => s.id === assignment.studentId);

              return (
                <div key={assignment.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="text-3xl">
                        {getActivityTypeIcon(assignment.activityType)}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {volunteer?.firstName} {volunteer?.lastName} → {student?.firstName} {student?.lastName}
                        </h3>
                        <p className="text-sm text-gray-600 capitalize">
                          {assignment.activityType.replace('-', ' ')}
                        </p>
                        <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(assignment.status)}`}>
                          {assignment.status}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">Started</p>
                      <p className="text-sm text-gray-600">{new Date(assignment.startDate).toLocaleDateString()}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Schedule & Location</h4>
                      <div className="space-y-1 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          {assignment.schedule}
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          {assignment.location}
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Volunteer Contact</h4>
                      <div className="space-y-1 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4" />
                          {volunteer?.phone}
                        </div>
                        <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4" />
                          {volunteer?.email}
                        </div>
                      </div>
                    </div>
                  </div>

                  {assignment.notes && (
                    <div className="bg-blue-50 p-3 rounded-lg mb-4">
                      <h4 className="text-sm font-semibold text-blue-900 mb-1">Assignment Notes</h4>
                      <p className="text-sm text-blue-800">{assignment.notes}</p>
                    </div>
                  )}

                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors text-sm">
                      View Details
                    </button>
                    <button className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors text-sm">
                      Edit Assignment
                    </button>
                    {assignment.status === 'active' && (
                      <button className="px-4 py-2 border border-red-300 text-red-600 rounded hover:bg-red-50 transition-colors text-sm">
                        End Assignment
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};