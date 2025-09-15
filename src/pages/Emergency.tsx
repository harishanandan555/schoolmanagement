import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useRoleBasedData } from '../hooks/useRoleBasedData';
import { 
  AlertTriangle, 
  Shield, 
  Phone, 
  FileText,
  Clock,
  User,
  MapPin,
  Plus,
  Search,
  Eye,
  Edit,
  CheckCircle,
  XCircle,
  Activity
} from 'lucide-react';

export const Emergency: React.FC = () => {
  const { user } = useAuth();
  const { students } = useRoleBasedData();
  const [activeTab, setActiveTab] = useState<'plans' | 'incidents'>('plans');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  // Mock emergency data
  const emergencyPlans = [
    {
      id: 'emergency-1',
      studentId: 'student-1',
      emergencyType: 'medical',
      procedures: [
        'Call 911 immediately',
        'Contact parent/guardian',
        'Notify school nurse',
        'Administer emergency medication if prescribed',
        'Stay with student until help arrives'
      ],
      contacts: [
        { name: 'David Smith', relationship: 'Father', phone: '(555) 123-4567', isPrimary: true },
        { name: 'Dr. Sarah Martinez', relationship: 'Neurologist', phone: '(555) 987-6543', isPrimary: false }
      ],
      medications: ['Baclofen 10mg', 'Emergency seizure medication'],
      equipment: ['Wheelchair', 'Communication device', 'Emergency medical kit'],
      specialInstructions: 'Student has cerebral palsy and may experience muscle spasms. Keep calm and ensure airway is clear.',
      lastUpdated: '2025-01-10T00:00:00Z',
      reviewDate: '2025-07-10T00:00:00Z'
    },
    {
      id: 'emergency-2',
      studentId: 'student-2',
      emergencyType: 'evacuation',
      procedures: [
        'Use evacuation chair for safe transport',
        'Follow designated accessible evacuation route',
        'Ensure student has communication device',
        'Meet at designated assembly point',
        'Account for all assistive equipment'
      ],
      contacts: [
        { name: 'Lisa Williams', relationship: 'Mother', phone: '(555) 234-5678', isPrimary: true }
      ],
      equipment: ['Evacuation chair', 'Communication device', 'Mobility aids'],
      specialInstructions: 'Student uses wheelchair and requires assistance for evacuation. Prioritize safe transport over speed.',
      lastUpdated: '2025-01-08T00:00:00Z',
      reviewDate: '2025-07-08T00:00:00Z'
    }
  ];

  const incidentReports = [
    {
      id: 'incident-1',
      studentId: 'student-1',
      incidentType: 'medical',
      severity: 'medium',
      description: 'Student experienced muscle spasms during PE class. Emergency procedures followed, parent contacted.',
      location: 'Gymnasium',
      dateTime: '2025-01-14T10:30:00Z',
      reportedBy: 'teacher-1',
      witnessIds: ['teacher-2', 'aide-1'],
      actionsToken: ['Called parent', 'Administered prescribed medication', 'Student rested in nurse office'],
      followUpRequired: true,
      status: 'resolved'
    },
    {
      id: 'incident-2',
      studentId: 'student-2',
      incidentType: 'equipment-failure',
      severity: 'low',
      description: 'Wheelchair lift on school bus malfunctioned during morning pickup. Alternative transport arranged.',
      location: 'School Bus #001',
      dateTime: '2025-01-12T07:45:00Z',
      reportedBy: 'driver-1',
      witnessIds: ['aide-2'],
      actionsToken: ['Arranged alternative transport', 'Notified maintenance', 'Contacted parent'],
      followUpRequired: false,
      status: 'closed'
    }
  ];

  const getEmergencyTypeColor = (type: string) => {
    switch (type) {
      case 'medical': return 'bg-red-100 text-red-800';
      case 'behavioral': return 'bg-orange-100 text-orange-800';
      case 'evacuation': return 'bg-blue-100 text-blue-800';
      case 'lockdown': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-100 text-red-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'resolved': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'closed': return <CheckCircle className="h-4 w-4 text-blue-500" />;
      case 'open': return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'investigating': return <Activity className="h-4 w-4 text-orange-500" />;
      default: return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const filteredPlans = emergencyPlans.filter(plan => {
    const student = students.find(s => s.id === plan.studentId);
    return student && 
      `${student.firstName} ${student.lastName}`.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const filteredIncidents = incidentReports.filter(incident => {
    const student = students.find(s => s.id === incident.studentId);
    return student && 
      `${student.firstName} ${student.lastName}`.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Emergency Management</h1>
              <p className="text-gray-600">Emergency plans and incident reporting for student safety</p>
            </div>
            {(user?.role === 'admin' || user?.role === 'teacher') && (
              <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Create Plan
              </button>
            )}
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Emergency Plans</p>
                <p className="text-3xl font-bold text-gray-900">{emergencyPlans.length}</p>
              </div>
              <Shield className="h-8 w-8 text-blue-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Recent Incidents</p>
                <p className="text-3xl font-bold text-gray-900">{incidentReports.length}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-orange-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Response Time</p>
                <p className="text-3xl font-bold text-gray-900">2.3</p>
                <p className="text-sm text-gray-500">minutes avg</p>
              </div>
              <Clock className="h-8 w-8 text-green-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Safety Score</p>
                <p className="text-3xl font-bold text-gray-900">96%</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('plans')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'plans'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Emergency Plans ({emergencyPlans.length})
              </button>
              <button
                onClick={() => setActiveTab('incidents')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'incidents'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Incident Reports ({incidentReports.length})
              </button>
            </nav>
          </div>
        </div>

        {/* Search */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder={activeTab === 'plans' ? "Search emergency plans..." : "Search incident reports..."}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>

        {/* Emergency Plans Tab */}
        {activeTab === 'plans' && (
          <div className="space-y-6">
            {filteredPlans.map((plan) => {
              const student = students.find(s => s.id === plan.studentId);
              const daysUntilReview = Math.ceil((new Date(plan.reviewDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));

              return (
                <div key={plan.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-red-100 rounded-lg">
                        <Shield className="h-6 w-6 text-red-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">
                          {student?.firstName} {student?.lastName}
                        </h3>
                        <p className="text-sm text-gray-600">{student?.gradeLevel}</p>
                        <span className={`text-xs px-2 py-1 rounded-full ${getEmergencyTypeColor(plan.emergencyType)}`}>
                          {plan.emergencyType} emergency
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="text-right mr-4">
                        <p className="text-sm font-medium text-gray-900">Review Due</p>
                        <p className="text-sm text-gray-600">{daysUntilReview} days</p>
                      </div>
                      <button 
                        onClick={() => setSelectedPlan(plan.id)}
                        className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors text-sm"
                      >
                        <Eye className="h-4 w-4" />
                        View Details
                      </button>
                      {(user?.role === 'admin' || user?.role === 'teacher') && (
                        <button className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors text-sm">
                          <Edit className="h-4 w-4" />
                          Edit
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-3">Emergency Procedures</h4>
                      <ul className="text-sm text-gray-600 space-y-2">
                        {plan.procedures.slice(0, 3).map((procedure, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full font-medium min-w-fit">
                              {index + 1}
                            </span>
                            {procedure}
                          </li>
                        ))}
                        {plan.procedures.length > 3 && (
                          <li className="text-blue-600 text-sm">+{plan.procedures.length - 3} more steps</li>
                        )}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-3">Emergency Contacts</h4>
                      <div className="space-y-2">
                        {plan.contacts.slice(0, 2).map((contact, index) => (
                          <div key={index} className="flex items-center gap-3 p-2 bg-gray-50 rounded">
                            <Phone className="h-4 w-4 text-blue-500" />
                            <div>
                              <p className="text-sm font-medium text-gray-900">{contact.name}</p>
                              <p className="text-xs text-gray-600">{contact.relationship} • {contact.phone}</p>
                            </div>
                            {contact.isPrimary && (
                              <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">Primary</span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <h4 className="text-sm font-semibold text-yellow-800 mb-2">Special Instructions</h4>
                    <p className="text-sm text-yellow-700">{plan.specialInstructions}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Incident Reports Tab */}
        {activeTab === 'incidents' && (
          <div className="space-y-6">
            {filteredIncidents.map((incident) => {
              const student = students.find(s => s.id === incident.studentId);

              return (
                <div key={incident.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-orange-100 rounded-lg">
                        <AlertTriangle className="h-6 w-6 text-orange-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {student?.firstName} {student?.lastName}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {new Date(incident.dateTime).toLocaleDateString()} at {new Date(incident.dateTime).toLocaleTimeString()}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`text-xs px-2 py-1 rounded-full ${getEmergencyTypeColor(incident.incidentType)}`}>
                            {incident.incidentType.replace('-', ' ')}
                          </span>
                          <span className={`text-xs px-2 py-1 rounded-full ${getSeverityColor(incident.severity)}`}>
                            {incident.severity} severity
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(incident.status)}
                      <span className="text-sm text-gray-600 capitalize">{incident.status}</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">Incident Description</h4>
                    <p className="text-sm text-gray-700">{incident.description}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Location & Time</h4>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin className="h-4 w-4" />
                        {incident.location}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Actions Taken</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {incident.actionsToken.slice(0, 2).map((action, index) => (
                          <li key={index} className="flex items-center gap-2">
                            <CheckCircle className="h-3 w-3 text-green-500" />
                            {action}
                          </li>
                        ))}
                        {incident.actionsToken.length > 2 && (
                          <li className="text-blue-600 text-sm">+{incident.actionsToken.length - 2} more actions</li>
                        )}
                      </ul>
                    </div>
                  </div>

                  {incident.followUpRequired && (
                    <div className="bg-blue-50 p-3 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-blue-500" />
                        <span className="text-sm font-medium text-blue-800">Follow-up Required</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};