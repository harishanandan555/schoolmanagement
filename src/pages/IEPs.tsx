import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useRoleBasedData } from '../hooks/useRoleBasedData';
import { 
  FileText, 
  Search, 
  Plus,
  Eye,
  Edit,
  Download,
  Calendar,
  Target,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock
} from 'lucide-react';

export const IEPs: React.FC = () => {
  const { user } = useAuth();
  const { students, ieps } = useRoleBasedData();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredIEPs = ieps.filter(iep => {
    const student = students.find(s => s.id === iep.studentId);
    const matchesSearch = student && 
      `${student.firstName} ${student.lastName}`.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || iep.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'draft': return <Edit className="h-5 w-5 text-yellow-500" />;
      case 'expired': return <AlertTriangle className="h-5 w-5 text-red-500" />;
      default: return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'draft': return 'bg-yellow-100 text-yellow-800';
      case 'expired': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const calculateOverallProgress = (goals: any[]) => {
    if (goals.length === 0) return 0;
    return Math.round(goals.reduce((sum, goal) => sum + goal.progress, 0) / goals.length);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">IEP Management</h1>
              <p className="text-gray-600">Individualized Education Programs for physically challenged students</p>
            </div>
            {(user?.role === 'admin' || user?.role === 'teacher') && (
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Create IEP
              </button>
            )}
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search IEPs by student name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="draft">Draft</option>
              <option value="expired">Expired</option>
            </select>
          </div>
        </div>

        {/* IEP Cards */}
        <div className="space-y-6">
          {filteredIEPs.map((iep) => {
            const student = students.find(s => s.id === iep.studentId);
            const overallProgress = calculateOverallProgress(iep.goals);
            const daysUntilReview = Math.ceil((new Date(iep.nextReviewDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));

            return (
              <div key={iep.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                  <div className="flex items-center gap-4 mb-4 lg:mb-0">
                    {student?.avatar ? (
                      <img
                        src={student.avatar}
                        alt={`${student?.firstName} ${student?.lastName}`}
                        className="h-16 w-16 rounded-full object-cover"
                      />
                    ) : (
                      <div className="h-16 w-16 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600 font-medium text-lg">
                          {student?.firstName[0]}{student?.lastName[0]}
                        </span>
                      </div>
                    )}
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">
                        {student?.firstName} {student?.lastName}
                      </h3>
                      <p className="text-gray-600">{student?.gradeLevel} • {iep.schoolYear}</p>
                      <div className="flex items-center gap-2 mt-1">
                        {getStatusIcon(iep.status)}
                        <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(iep.status)}`}>
                          {iep.status.charAt(0).toUpperCase() + iep.status.slice(1)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors text-sm">
                      <Eye className="h-4 w-4" />
                      View Details
                    </button>
                    {(user?.role === 'admin' || user?.role === 'teacher') && (
                      <>
                        <button className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors text-sm">
                          <Edit className="h-4 w-4" />
                          Edit
                        </button>
                        <button className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors text-sm">
                          <Download className="h-4 w-4" />
                          Export
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {/* Progress Overview */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Overall Progress</span>
                      <TrendingUp className="h-4 w-4 text-green-500" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900 mb-2">{overallProgress}%</div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                        style={{ width: `${overallProgress}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Active Goals</span>
                      <Target className="h-4 w-4 text-blue-500" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">{iep.goals.length}</div>
                    <div className="text-sm text-gray-600">
                      {iep.goals.filter(g => g.status === 'achieved').length} completed
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Next Review</span>
                      <Calendar className="h-4 w-4 text-purple-500" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">{daysUntilReview}</div>
                    <div className="text-sm text-gray-600">days remaining</div>
                  </div>
                </div>

                {/* Goals Summary */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Current Goals</h4>
                  <div className="space-y-3">
                    {iep.goals.slice(0, 3).map((goal) => (
                      <div key={goal.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <h5 className="font-medium text-gray-900">{goal.title}</h5>
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            goal.status === 'achieved' ? 'bg-green-100 text-green-800' :
                            goal.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {goal.status.replace('-', ' ')}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{goal.description}</p>
                        <div className="flex justify-between items-center">
                          <div className="flex-1 mr-4">
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-green-500 h-2 rounded-full transition-all duration-300" 
                                style={{ width: `${goal.progress}%` }}
                              ></div>
                            </div>
                          </div>
                          <span className="text-sm font-medium text-gray-700">{goal.progress}%</span>
                        </div>
                      </div>
                    ))}
                    {iep.goals.length > 3 && (
                      <div className="text-center">
                        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                          View all {iep.goals.length} goals →
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Services and Accommodations */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-3">Therapy Services</h4>
                    <div className="space-y-2">
                      {iep.services.map((service) => (
                        <div key={service.id} className="flex justify-between items-center text-sm">
                          <span className="text-gray-700 capitalize">{service.type} Therapy</span>
                          <span className="text-gray-600">{service.frequency}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-3">Key Accommodations</h4>
                    <div className="space-y-1">
                      {iep.accommodations.slice(0, 3).map((accommodation, index) => (
                        <div key={index} className="text-sm text-gray-700">
                          • {accommodation}
                        </div>
                      ))}
                      {iep.accommodations.length > 3 && (
                        <div className="text-sm text-blue-600">
                          +{iep.accommodations.length - 3} more accommodations
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredIEPs.length === 0 && (
          <div className="text-center py-12">
            <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No IEPs found</h3>
            <p className="text-gray-600">
              {searchTerm ? 'Try adjusting your search criteria' : 'No IEPs have been created yet'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};