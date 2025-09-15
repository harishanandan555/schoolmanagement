import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useRoleBasedData } from '../hooks/useRoleBasedData';
import { useMockData } from '../hooks/useMockData';
import { 
  DollarSign, 
  Search, 
  Filter,
  Plus,
  ExternalLink,
  Calendar,
  CheckCircle,
  Clock,
  AlertTriangle,
  X,
  FileText,
  Building,
  Users,
  Phone,
  Mail,
  Globe
} from 'lucide-react';

export const Funding: React.FC = () => {
  const { user } = useAuth();
  const { students } = useRoleBasedData();
  const { data } = useMockData();
  const [activeTab, setActiveTab] = useState<'sources' | 'applications'>('sources');
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [selectedSource, setSelectedSource] = useState<string | null>(null);

  const filteredSources = data.fundingSources.filter(source => {
    const matchesSearch = source.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         source.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || source.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const filteredApplications = data.grantApplications.filter(app => {
    const student = students.find(s => s.id === app.studentId);
    const source = data.fundingSources.find(s => s.id === app.fundingSourceId);
    return student && source && (
      `${student.firstName} ${student.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      source.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'submitted': return 'bg-blue-100 text-blue-800';
      case 'under-review': return 'bg-yellow-100 text-yellow-800';
      case 'denied': return 'bg-red-100 text-red-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'submitted': return <Clock className="h-4 w-4 text-blue-500" />;
      case 'under-review': return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'denied': return <X className="h-4 w-4 text-red-500" />;
      case 'draft': return <FileText className="h-4 w-4 text-gray-500" />;
      default: return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'federal': return <Building className="h-5 w-5 text-blue-500" />;
      case 'state': return <Building className="h-5 w-5 text-green-500" />;
      case 'local': return <Users className="h-5 w-5 text-purple-500" />;
      case 'private': return <DollarSign className="h-5 w-5 text-orange-500" />;
      case 'insurance': return <FileText className="h-5 w-5 text-teal-500" />;
      default: return <DollarSign className="h-5 w-5 text-gray-500" />;
    }
  };

  const totalApplications = data.grantApplications.length;
  const approvedApplications = data.grantApplications.filter(app => app.status === 'approved').length;
  const pendingApplications = data.grantApplications.filter(app => 
    app.status === 'submitted' || app.status === 'under-review'
  ).length;
  const totalRequested = data.grantApplications.reduce((sum, app) => sum + app.requestedAmount, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Funding & Grants</h1>
              <p className="text-gray-600">Manage funding sources and grant applications for assistive technology</p>
            </div>
            {(user?.role === 'admin' || user?.role === 'parent') && (
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                <Plus className="h-5 w-5" />
                New Application
              </button>
            )}
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Applications</p>
                <p className="text-3xl font-bold text-gray-900">{totalApplications}</p>
              </div>
              <FileText className="h-8 w-8 text-blue-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Approved</p>
                <p className="text-3xl font-bold text-gray-900">{approvedApplications}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-3xl font-bold text-gray-900">{pendingApplications}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Requested</p>
                <p className="text-3xl font-bold text-gray-900">${totalRequested.toLocaleString()}</p>
              </div>
              <DollarSign className="h-8 w-8 text-orange-600" />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('sources')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'sources'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Funding Sources ({data.fundingSources.length})
              </button>
              <button
                onClick={() => setActiveTab('applications')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'applications'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Grant Applications ({data.grantApplications.length})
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
                placeholder={activeTab === 'sources' ? "Search funding sources..." : "Search applications..."}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            {activeTab === 'sources' && (
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Types</option>
                <option value="federal">Federal</option>
                <option value="state">State</option>
                <option value="local">Local</option>
                <option value="private">Private</option>
                <option value="insurance">Insurance</option>
              </select>
            )}
          </div>
        </div>

        {/* Funding Sources Tab */}
        {activeTab === 'sources' && (
          <div className="space-y-6">
            {filteredSources.map((source) => (
              <div key={source.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-gray-100 rounded-lg">
                      {getTypeIcon(source.type)}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{source.name}</h3>
                      <p className="text-gray-600 mb-3">{source.description}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="capitalize">{source.type} funding</span>
                        {source.maxAmount && (
                          <>
                            <span>•</span>
                            <span>Max: ${source.maxAmount.toLocaleString()}</span>
                          </>
                        )}
                        {source.applicationDeadline && (
                          <>
                            <span>•</span>
                            <span>Deadline: {new Date(source.applicationDeadline).toLocaleDateString()}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedSource(source.id)}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors text-sm"
                  >
                    View Details
                  </button>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Eligibility Requirements</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {source.eligibilityRequirements.slice(0, 3).map((req, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        {req}
                      </li>
                    ))}
                    {source.eligibilityRequirements.length > 3 && (
                      <li className="text-blue-600 text-sm">
                        +{source.eligibilityRequirements.length - 3} more requirements
                      </li>
                    )}
                  </ul>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Building className="h-4 w-4" />
                      {source.contactInfo.organization}
                    </div>
                    <div className="flex items-center gap-1">
                      <Phone className="h-4 w-4" />
                      {source.contactInfo.phone}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={source.contactInfo.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Website
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Grant Applications Tab */}
        {activeTab === 'applications' && (
          <div className="space-y-6">
            {filteredApplications.map((application) => {
              const student = students.find(s => s.id === application.studentId);
              const source = data.fundingSources.find(s => s.id === application.fundingSourceId);
              
              return (
                <div key={application.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-gray-100 rounded-lg">
                        <FileText className="h-6 w-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">
                          {student?.firstName} {student?.lastName} - {source?.name}
                        </h3>
                        <p className="text-gray-600 mb-2">{application.purpose}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span>Amount: ${application.requestedAmount.toLocaleString()}</span>
                          {application.submittedDate && (
                            <>
                              <span>•</span>
                              <span>Submitted: {new Date(application.submittedDate).toLocaleDateString()}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(application.status)}
                      <span className={`text-sm px-3 py-1 rounded-full ${getStatusColor(application.status)}`}>
                        {application.status.replace('-', ' ')}
                      </span>
                    </div>
                  </div>

                  {application.notes && (
                    <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-700">{application.notes}</p>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div className="text-sm text-gray-600">
                      {application.decisionDate ? (
                        <span>Decision: {new Date(application.decisionDate).toLocaleDateString()}</span>
                      ) : (
                        <span>Awaiting decision</span>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <button className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors text-sm">
                        View Details
                      </button>
                      {(user?.role === 'admin' || user?.role === 'parent') && application.status === 'draft' && (
                        <button className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors text-sm">
                          Edit Application
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Funding Source Detail Modal */}
        {selectedSource && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              {(() => {
                const source = data.fundingSources.find(s => s.id === selectedSource);
                if (!source) return null;

                return (
                  <>
                    <div className="p-6 border-b border-gray-200">
                      <div className="flex justify-between items-center">
                        <h2 className="text-2xl font-bold text-gray-900">{source.name}</h2>
                        <button 
                          onClick={() => setSelectedSource(null)}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          ×
                        </button>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
                          <p className="text-gray-700">{source.description}</p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <h4 className="font-medium text-gray-900 mb-2">Type</h4>
                            <div className="flex items-center gap-2">
                              {getTypeIcon(source.type)}
                              <span className="capitalize">{source.type}</span>
                            </div>
                          </div>
                          {source.maxAmount && (
                            <div>
                              <h4 className="font-medium text-gray-900 mb-2">Maximum Amount</h4>
                              <p className="text-gray-700">${source.maxAmount.toLocaleString()}</p>
                            </div>
                          )}
                        </div>

                        {source.applicationDeadline && (
                          <div>
                            <h4 className="font-medium text-gray-900 mb-2">Application Deadline</h4>
                            <div className="flex items-center gap-2">
                              <Calendar className="h-4 w-4 text-gray-500" />
                              <span>{new Date(source.applicationDeadline).toLocaleDateString()}</span>
                            </div>
                          </div>
                        )}

                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-3">Eligibility Requirements</h3>
                          <ul className="space-y-2">
                            {source.eligibilityRequirements.map((req, index) => (
                              <li key={index} className="flex items-start gap-2">
                                <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                                <span className="text-gray-700">{req}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-3">Contact Information</h3>
                          <div className="space-y-3">
                            <div className="flex items-center gap-3">
                              <Building className="h-5 w-5 text-gray-500" />
                              <span className="text-gray-700">{source.contactInfo.organization}</span>
                            </div>
                            <div className="flex items-center gap-3">
                              <Phone className="h-5 w-5 text-gray-500" />
                              <span className="text-gray-700">{source.contactInfo.phone}</span>
                            </div>
                            <div className="flex items-center gap-3">
                              <Mail className="h-5 w-5 text-gray-500" />
                              <span className="text-gray-700">{source.contactInfo.email}</span>
                            </div>
                            <div className="flex items-center gap-3">
                              <Globe className="h-5 w-5 text-gray-500" />
                              <a 
                                href={source.contactInfo.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-600 hover:text-blue-700"
                              >
                                {source.contactInfo.website}
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-3 mt-8">
                        <button 
                          onClick={() => setSelectedSource(null)}
                          className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                        >
                          Close
                        </button>
                        {(user?.role === 'admin' || user?.role === 'parent') && (
                          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                            Apply for Grant
                          </button>
                        )}
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};