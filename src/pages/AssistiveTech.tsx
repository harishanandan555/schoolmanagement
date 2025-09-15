import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useRoleBasedData } from '../hooks/useRoleBasedData';
import { useMockData } from '../hooks/useMockData';
import { 
  Monitor, 
  Smartphone, 
  Headphones, 
  Gamepad2,
  Search,
  Plus,
  Settings,
  TrendingUp,
  CheckCircle,
  AlertTriangle,
  Clock,
  DollarSign,
  Users,
  Wrench,
  Eye,
  MousePointer
} from 'lucide-react';

export const AssistiveTech: React.FC = () => {
  const { user } = useAuth();
  const { students, studentATAssignments } = useRoleBasedData();
  const { data } = useMockData();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDevice, setSelectedDevice] = useState<string | null>(null);

  const filteredDevices = data.assistiveTechnology.filter(device => {
    const matchesSearch = device.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         device.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || device.type === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getDeviceTypeIcon = (type: string) => {
    switch (type) {
      case 'computer-access': return <Monitor className="h-6 w-6 text-blue-500" />;
      case 'communication': return <Smartphone className="h-6 w-6 text-green-500" />;
      case 'mobility': return <Gamepad2 className="h-6 w-6 text-purple-500" />;
      case 'environmental-control': return <Settings className="h-6 w-6 text-orange-500" />;
      default: return <Monitor className="h-6 w-6 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'trial': return 'bg-blue-100 text-blue-800';
      case 'approved': return 'bg-purple-100 text-purple-800';
      case 'discontinued': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const totalDevices = data.assistiveTechnology.length;
  const activeAssignments = studentATAssignments.filter(a => a.status === 'active').length;
  const trialDevices = studentATAssignments.filter(a => a.status === 'trial').length;
  const totalValue = data.assistiveTechnology.reduce((sum, device) => sum + device.cost, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Assistive Technology</h1>
              <p className="text-gray-600">Manage devices and equipment for physically challenged students</p>
            </div>
            {(user?.role === 'admin' || user?.role === 'teacher') && (
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Add Device
              </button>
            )}
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Devices</p>
                <p className="text-3xl font-bold text-gray-900">{totalDevices}</p>
              </div>
              <Monitor className="h-8 w-8 text-blue-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Assignments</p>
                <p className="text-3xl font-bold text-gray-900">{activeAssignments}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Trial Devices</p>
                <p className="text-3xl font-bold text-gray-900">{trialDevices}</p>
              </div>
              <Clock className="h-8 w-8 text-purple-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Value</p>
                <p className="text-3xl font-bold text-gray-900">${totalValue.toLocaleString()}</p>
              </div>
              <DollarSign className="h-8 w-8 text-orange-600" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Device Catalog */}
          <div className="lg:col-span-2">
            {/* Search and Filters */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search devices..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">All Categories</option>
                  <option value="computer-access">Computer Access</option>
                  <option value="communication">Communication</option>
                  <option value="mobility">Mobility</option>
                  <option value="environmental-control">Environmental Control</option>
                </select>
              </div>
            </div>

            {/* Device Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredDevices.map((device) => {
                const assignments = studentATAssignments.filter(a => a.technologyId === device.id);
                const activeUsers = assignments.filter(a => a.status === 'active').length;

                return (
                  <div key={device.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="p-3 bg-gray-100 rounded-lg">
                        {getDeviceTypeIcon(device.type)}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">{device.name}</h3>
                        <p className="text-sm text-gray-600 mb-2">{device.manufacturer} - {device.model}</p>
                        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                          {device.type.replace('-', ' ')}
                        </span>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900">${device.cost.toLocaleString()}</p>
                        <p className="text-sm text-gray-600">{activeUsers} active users</p>
                      </div>
                    </div>

                    <p className="text-sm text-gray-700 mb-4">{device.description}</p>

                    <div className="mb-4">
                      <h4 className="text-sm font-medium text-gray-700 mb-2">Compatibility</h4>
                      <div className="flex flex-wrap gap-1">
                        {device.compatibility.map((comp, index) => (
                          <span key={index} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                            {comp}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="text-sm font-medium text-gray-700 mb-2">Funding Sources</h4>
                      <div className="flex flex-wrap gap-1">
                        {device.fundingSources.map((source, index) => (
                          <span key={index} className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded">
                            {source}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button 
                        onClick={() => setSelectedDevice(device.id)}
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors text-sm"
                      >
                        <Eye className="h-4 w-4" />
                        View Details
                      </button>
                      {(user?.role === 'admin' || user?.role === 'teacher') && (
                        <button className="flex items-center justify-center gap-2 px-3 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors text-sm">
                          <Settings className="h-4 w-4" />
                          Assign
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
            {/* Student Assignments */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Student Assignments</h3>
              <div className="space-y-3">
                {studentATAssignments.slice(0, 5).map((assignment) => {
                  const student = students.find(s => s.id === assignment.studentId);
                  const device = data.assistiveTechnology.find(d => d.id === assignment.technologyId);
                  
                  return (
                    <div key={assignment.id} className="p-3 border border-gray-200 rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-medium text-gray-900 text-sm">
                          {student?.firstName} {student?.lastName}
                        </h4>
                        <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(assignment.status)}`}>
                          {assignment.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{device?.name}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-500">Proficiency</span>
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: `${assignment.proficiencyLevel}%` }}
                            ></div>
                          </div>
                          <span className="text-xs text-gray-600">{assignment.proficiencyLevel}%</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Device Categories */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Device Categories</h3>
              <div className="space-y-2">
                {[
                  { type: 'computer-access', label: 'Computer Access', count: data.assistiveTechnology.filter(d => d.type === 'computer-access').length },
                  { type: 'communication', label: 'Communication', count: data.assistiveTechnology.filter(d => d.type === 'communication').length },
                  { type: 'mobility', label: 'Mobility', count: data.assistiveTechnology.filter(d => d.type === 'mobility').length },
                  { type: 'environmental-control', label: 'Environmental Control', count: data.assistiveTechnology.filter(d => d.type === 'environmental-control').length }
                ].map(({ type, label, count }) => (
                  <div key={type} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {getDeviceTypeIcon(type)}
                      <span className="text-sm text-gray-700">{label}</span>
                    </div>
                    <span className="text-sm font-medium text-gray-900">{count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Maintenance Schedule */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Maintenance Schedule</h3>
              <div className="space-y-3">
                {data.assistiveTechnology.slice(0, 3).map((device) => (
                  <div key={device.id} className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <Wrench className="h-4 w-4 text-yellow-600" />
                      <span className="font-medium text-yellow-800 text-sm">{device.name}</span>
                    </div>
                    <p className="text-xs text-yellow-700">{device.maintenanceSchedule}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Device Detail Modal */}
        {selectedDevice && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              {(() => {
                const device = data.assistiveTechnology.find(d => d.id === selectedDevice);
                if (!device) return null;

                return (
                  <>
                    <div className="p-6 border-b border-gray-200">
                      <div className="flex justify-between items-center">
                        <h2 className="text-2xl font-bold text-gray-900">{device.name}</h2>
                        <button 
                          onClick={() => setSelectedDevice(null)}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          ×
                        </button>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-3">Device Information</h3>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <p className="text-sm font-medium text-gray-700">Manufacturer</p>
                              <p className="text-sm text-gray-600">{device.manufacturer}</p>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-700">Model</p>
                              <p className="text-sm text-gray-600">{device.model}</p>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-700">Type</p>
                              <p className="text-sm text-gray-600 capitalize">{device.type.replace('-', ' ')}</p>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-700">Cost</p>
                              <p className="text-sm text-gray-600">${device.cost.toLocaleString()}</p>
                            </div>
                          </div>
                        </div>

                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
                          <p className="text-gray-700">{device.description}</p>
                        </div>

                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-3">Setup Instructions</h3>
                          <p className="text-gray-700">{device.setupInstructions}</p>
                        </div>

                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-3">Maintenance</h3>
                          <p className="text-gray-700">{device.maintenanceSchedule}</p>
                        </div>

                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-3">Compatibility</h3>
                          <div className="flex flex-wrap gap-2">
                            {device.compatibility.map((comp, index) => (
                              <span key={index} className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">
                                {comp}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-3">Funding Sources</h3>
                          <div className="flex flex-wrap gap-2">
                            {device.fundingSources.map((source, index) => (
                              <span key={index} className="bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full">
                                {source}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-3 mt-8">
                        <button 
                          onClick={() => setSelectedDevice(null)}
                          className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                        >
                          Close
                        </button>
                        {(user?.role === 'admin' || user?.role === 'teacher') && (
                          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                            Assign to Student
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