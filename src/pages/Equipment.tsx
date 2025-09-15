import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { 
  Package, 
  Wrench, 
  AlertTriangle, 
  CheckCircle,
  Calendar,
  DollarSign,
  Search,
  Filter,
  Plus,
  Eye,
  Edit,
  MapPin,
  User,
  Clock
} from 'lucide-react';

export const Equipment: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'inventory' | 'maintenance'>('inventory');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  // Mock equipment data
  const equipmentItems = [
    {
      id: 'eq-1',
      name: 'Rifton Activity Chair - Model AC-001',
      category: 'mobility',
      serialNumber: 'RF-AC-2024-001',
      manufacturer: 'Rifton',
      model: 'AC-001',
      purchaseDate: '2024-08-15T00:00:00Z',
      warrantyExpiration: '2027-08-15T00:00:00Z',
      condition: 'excellent',
      location: 'Classroom 101',
      assignedTo: 'student-1',
      maintenanceSchedule: 'Monthly',
      lastMaintenance: '2025-01-01T00:00:00Z',
      nextMaintenance: '2025-02-01T00:00:00Z',
      cost: 1299.99
    },
    {
      id: 'eq-2',
      name: 'Tobii Dynavox I-Series Communication Device',
      category: 'communication',
      serialNumber: 'TD-I16-2024-002',
      manufacturer: 'Tobii Dynavox',
      model: 'I-16',
      purchaseDate: '2024-09-01T00:00:00Z',
      warrantyExpiration: '2026-09-01T00:00:00Z',
      condition: 'good',
      location: 'Speech Therapy Room',
      assignedTo: 'student-2',
      maintenanceSchedule: 'Bi-weekly',
      lastMaintenance: '2025-01-10T00:00:00Z',
      nextMaintenance: '2025-01-24T00:00:00Z',
      cost: 8999.99
    },
    {
      id: 'eq-3',
      name: 'BigKeys LX Adaptive Keyboard',
      category: 'learning',
      serialNumber: 'BK-LX-2024-003',
      manufacturer: 'Greystone Digital',
      model: 'LX-1000',
      purchaseDate: '2024-07-20T00:00:00Z',
      warrantyExpiration: '2025-07-20T00:00:00Z',
      condition: 'good',
      location: 'Computer Lab',
      assignedTo: 'student-1',
      maintenanceSchedule: 'Weekly cleaning',
      lastMaintenance: '2025-01-14T00:00:00Z',
      nextMaintenance: '2025-01-21T00:00:00Z',
      cost: 149.99
    },
    {
      id: 'eq-4',
      name: 'Hydraulic Patient Lift',
      category: 'therapy',
      serialNumber: 'HPL-2024-004',
      manufacturer: 'Invacare',
      model: 'Reliant 450',
      purchaseDate: '2024-06-10T00:00:00Z',
      warrantyExpiration: '2026-06-10T00:00:00Z',
      condition: 'needs-repair',
      location: 'Physical Therapy Room',
      assignedTo: null,
      maintenanceSchedule: 'Monthly inspection',
      lastMaintenance: '2024-12-15T00:00:00Z',
      nextMaintenance: '2025-01-15T00:00:00Z',
      cost: 2499.99
    }
  ];

  const maintenanceRecords = [
    {
      id: 'maint-1',
      equipmentId: 'eq-1',
      maintenanceType: 'routine',
      description: 'Monthly safety inspection and cleaning. All components functioning properly.',
      performedBy: 'maintenance-staff-1',
      date: '2025-01-01T00:00:00Z',
      cost: 0,
      partsReplaced: [],
      nextMaintenanceDate: '2025-02-01T00:00:00Z',
      status: 'completed'
    },
    {
      id: 'maint-2',
      equipmentId: 'eq-2',
      maintenanceType: 'calibration',
      description: 'Eye-tracking calibration and software update. Improved accuracy by 15%.',
      performedBy: 'tech-specialist-1',
      date: '2025-01-10T00:00:00Z',
      cost: 150,
      partsReplaced: [],
      nextMaintenanceDate: '2025-01-24T00:00:00Z',
      status: 'completed'
    },
    {
      id: 'maint-3',
      equipmentId: 'eq-4',
      maintenanceType: 'repair',
      description: 'Hydraulic pump replacement due to pressure loss. Unit restored to full functionality.',
      performedBy: 'certified-technician-1',
      date: '2025-01-12T00:00:00Z',
      cost: 450,
      partsReplaced: ['Hydraulic pump', 'Pressure seals'],
      nextMaintenanceDate: '2025-02-12T00:00:00Z',
      status: 'completed'
    },
    {
      id: 'maint-4',
      equipmentId: 'eq-3',
      maintenanceType: 'routine',
      description: 'Weekly cleaning and key function testing.',
      performedBy: 'maintenance-staff-2',
      date: '2025-01-14T00:00:00Z',
      cost: 0,
      partsReplaced: [],
      nextMaintenanceDate: '2025-01-21T00:00:00Z',
      status: 'completed'
    }
  ];

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case 'excellent': return 'bg-green-100 text-green-800';
      case 'good': return 'bg-blue-100 text-blue-800';
      case 'fair': return 'bg-yellow-100 text-yellow-800';
      case 'needs-repair': return 'bg-red-100 text-red-800';
      case 'retired': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'mobility': return '♿';
      case 'communication': return '💬';
      case 'learning': return '📚';
      case 'therapy': return '🏥';
      case 'safety': return '🛡️';
      default: return '📦';
    }
  };

  const getMaintenanceTypeColor = (type: string) => {
    switch (type) {
      case 'routine': return 'bg-blue-100 text-blue-800';
      case 'repair': return 'bg-red-100 text-red-800';
      case 'calibration': return 'bg-purple-100 text-purple-800';
      case 'replacement': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredEquipment = equipmentItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.serialNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.manufacturer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const totalEquipment = equipmentItems.length;
  const needsRepair = equipmentItems.filter(item => item.condition === 'needs-repair').length;
  const overdueMaintenance = equipmentItems.filter(item => 
    new Date(item.nextMaintenance) < new Date()
  ).length;
  const totalValue = equipmentItems.reduce((sum, item) => sum + item.cost, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Equipment Management</h1>
              <p className="text-gray-600">Track and maintain assistive technology and therapy equipment</p>
            </div>
            {(user?.role === 'admin') && (
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Add Equipment
              </button>
            )}
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Equipment</p>
                <p className="text-3xl font-bold text-gray-900">{totalEquipment}</p>
              </div>
              <Package className="h-8 w-8 text-blue-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Needs Repair</p>
                <p className="text-3xl font-bold text-gray-900">{needsRepair}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Overdue Maintenance</p>
                <p className="text-3xl font-bold text-gray-900">{overdueMaintenance}</p>
              </div>
              <Clock className="h-8 w-8 text-orange-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Value</p>
                <p className="text-3xl font-bold text-gray-900">${totalValue.toLocaleString()}</p>
              </div>
              <DollarSign className="h-8 w-8 text-green-600" />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('inventory')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'inventory'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Equipment Inventory ({equipmentItems.length})
              </button>
              <button
                onClick={() => setActiveTab('maintenance')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'maintenance'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Maintenance Records ({maintenanceRecords.length})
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
                placeholder={activeTab === 'inventory' ? "Search equipment..." : "Search maintenance records..."}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            {activeTab === 'inventory' && (
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Categories</option>
                <option value="mobility">Mobility</option>
                <option value="communication">Communication</option>
                <option value="learning">Learning</option>
                <option value="therapy">Therapy</option>
                <option value="safety">Safety</option>
              </select>
            )}
          </div>
        </div>

        {/* Equipment Inventory Tab */}
        {activeTab === 'inventory' && (
          <div className="space-y-6">
            {filteredEquipment.map((item) => (
              <div key={item.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="text-3xl">
                      {getCategoryIcon(item.category)}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                      <p className="text-sm text-gray-600">{item.manufacturer} - {item.model}</p>
                      <p className="text-sm text-gray-500">Serial: {item.serialNumber}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className={`text-xs px-2 py-1 rounded-full ${getConditionColor(item.condition)}`}>
                          {item.condition.replace('-', ' ')}
                        </span>
                        <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded-full capitalize">
                          {item.category}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-900">${item.cost.toLocaleString()}</p>
                    <p className="text-sm text-gray-600">Purchase Value</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">Location & Assignment</h4>
                    <div className="space-y-1 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        {item.location}
                      </div>
                      {item.assignedTo && (
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4" />
                          Assigned to student
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">Maintenance</h4>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p>Schedule: {item.maintenanceSchedule}</p>
                      <p>Last: {new Date(item.lastMaintenance).toLocaleDateString()}</p>
                      <p className={`font-medium ${
                        new Date(item.nextMaintenance) < new Date() ? 'text-red-600' : 'text-green-600'
                      }`}>
                        Next: {new Date(item.nextMaintenance).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">Warranty</h4>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p>Purchased: {new Date(item.purchaseDate).toLocaleDateString()}</p>
                      {item.warrantyExpiration && (
                        <p className={`font-medium ${
                          new Date(item.warrantyExpiration) < new Date() ? 'text-red-600' : 'text-green-600'
                        }`}>
                          Warranty: {new Date(item.warrantyExpiration).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {item.condition === 'needs-repair' && (
                  <div className="bg-red-50 p-3 rounded-lg mb-4">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-red-500" />
                      <span className="text-sm font-medium text-red-800">Equipment Needs Repair</span>
                    </div>
                    <p className="text-sm text-red-700 mt-1">Schedule maintenance as soon as possible</p>
                  </div>
                )}

                {new Date(item.nextMaintenance) < new Date() && (
                  <div className="bg-orange-50 p-3 rounded-lg mb-4">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-orange-500" />
                      <span className="text-sm font-medium text-orange-800">Maintenance Overdue</span>
                    </div>
                    <p className="text-sm text-orange-700 mt-1">
                      Scheduled maintenance was due {new Date(item.nextMaintenance).toLocaleDateString()}
                    </p>
                  </div>
                )}

                <div className="flex gap-2">
                  <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors text-sm">
                    <Eye className="h-4 w-4" />
                    View Details
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors text-sm">
                    <Edit className="h-4 w-4" />
                    Edit
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors text-sm">
                    <Wrench className="h-4 w-4" />
                    Schedule Maintenance
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Maintenance Records Tab */}
        {activeTab === 'maintenance' && (
          <div className="space-y-6">
            {maintenanceRecords.map((record) => {
              const equipment = equipmentItems.find(item => item.id === record.equipmentId);

              return (
                <div key={record.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-gray-100 rounded-lg">
                        <Wrench className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{equipment?.name}</h3>
                        <p className="text-sm text-gray-600">Serial: {equipment?.serialNumber}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`text-xs px-2 py-1 rounded-full ${getMaintenanceTypeColor(record.maintenanceType)}`}>
                            {record.maintenanceType}
                          </span>
                          <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                            {record.status}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        {new Date(record.date).toLocaleDateString()}
                      </p>
                      {record.cost > 0 && (
                        <p className="text-lg font-bold text-gray-900">${record.cost}</p>
                      )}
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">Maintenance Description</h4>
                    <p className="text-sm text-gray-700">{record.description}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Performed By</h4>
                      <p className="text-sm text-gray-600">{record.performedBy}</p>
                    </div>

                    {record.nextMaintenanceDate && (
                      <div>
                        <h4 className="text-sm font-semibold text-gray-900 mb-2">Next Maintenance</h4>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-blue-500" />
                          <span className="text-sm text-gray-600">
                            {new Date(record.nextMaintenanceDate).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {record.partsReplaced && record.partsReplaced.length > 0 && (
                    <div className="bg-blue-50 p-3 rounded-lg">
                      <h4 className="text-sm font-semibold text-blue-900 mb-2">Parts Replaced</h4>
                      <ul className="text-sm text-blue-800">
                        {record.partsReplaced.map((part, index) => (
                          <li key={index}>• {part}</li>
                        ))}
                      </ul>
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