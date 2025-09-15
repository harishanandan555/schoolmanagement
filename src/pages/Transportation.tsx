import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useRoleBasedData } from '../hooks/useRoleBasedData';
import { 
  Truck, 
  MapPin, 
  Clock, 
  User, 
  Shield,
  AlertTriangle,
  CheckCircle,
  Search,
  Plus,
  Settings,
  Route,
  Calendar,
  Phone
} from 'lucide-react';

export const Transportation: React.FC = () => {
  const { user } = useAuth();
  const { students } = useRoleBasedData();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRoute, setSelectedRoute] = useState<string | null>(null);

  // Mock transportation data
  const transportationPlans = [
    {
      id: 'transport-1',
      studentId: 'student-1',
      transportationType: 'wheelchair-accessible-bus',
      pickupLocation: '123 Oak Street, Springfield, IL',
      dropoffLocation: 'Lincoln Elementary School',
      pickupTime: '07:30',
      dropoffTime: '15:45',
      driverId: 'driver-1',
      vehicleId: 'bus-001',
      accommodations: ['Wheelchair lift', 'Secured wheelchair position', 'Emergency medical kit'],
      emergencyProcedures: ['Contact parent immediately', 'Call 911 if medical emergency', 'Notify school nurse'],
      status: 'active',
      effectiveDate: '2024-09-01T00:00:00Z'
    },
    {
      id: 'transport-2',
      studentId: 'student-2',
      transportationType: 'specialized-transport',
      pickupLocation: '456 Maple Avenue, Springfield, IL',
      dropoffLocation: 'Lincoln Elementary School',
      pickupTime: '08:00',
      dropoffTime: '15:30',
      driverId: 'driver-2',
      vehicleId: 'van-002',
      accommodations: ['Mobility assistance', 'Medical equipment storage', 'Trained aide on board'],
      emergencyProcedures: ['Medical emergency protocol', 'Parent notification system', 'Hospital route planned'],
      status: 'active',
      effectiveDate: '2024-09-01T00:00:00Z'
    }
  ];

  const vehicles = [
    {
      id: 'bus-001',
      type: 'bus',
      capacity: 24,
      wheelchairAccessible: true,
      liftType: 'hydraulic',
      safetyFeatures: ['GPS tracking', 'Emergency radio', 'First aid kit', 'Fire extinguisher'],
      maintenanceSchedule: 'Monthly',
      lastInspection: '2025-01-01T00:00:00Z',
      nextInspection: '2025-02-01T00:00:00Z',
      status: 'active'
    },
    {
      id: 'van-002',
      type: 'van',
      capacity: 8,
      wheelchairAccessible: true,
      liftType: 'ramp',
      safetyFeatures: ['GPS tracking', 'Medical equipment storage', 'Emergency communication'],
      maintenanceSchedule: 'Bi-weekly',
      lastInspection: '2025-01-10T00:00:00Z',
      nextInspection: '2025-02-10T00:00:00Z',
      status: 'active'
    }
  ];

  const drivers = [
    {
      id: 'driver-1',
      name: 'Robert Martinez',
      phone: '(217) 555-0101',
      certifications: ['CDL Class B', 'Special Needs Transport', 'First Aid/CPR'],
      experience: '8 years',
      status: 'active'
    },
    {
      id: 'driver-2',
      name: 'Linda Johnson',
      phone: '(217) 555-0102',
      certifications: ['CDL Class C', 'Medical Transport', 'Emergency Response'],
      experience: '12 years',
      status: 'active'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'inactive': return 'bg-gray-100 text-gray-800';
      case 'maintenance': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTransportIcon = (type: string) => {
    switch (type) {
      case 'wheelchair-accessible-bus': return <Truck className="h-6 w-6 text-blue-500" />;
      case 'specialized-transport': return <Truck className="h-6 w-6 text-purple-500" />;
      case 'van': return <Truck className="h-6 w-6 text-green-500" />;
      default: return <Truck className="h-6 w-6 text-gray-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Transportation Management</h1>
              <p className="text-gray-600">Specialized transportation for physically challenged students</p>
            </div>
            {(user?.role === 'admin') && (
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Add Route
              </button>
            )}
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Routes</p>
                <p className="text-3xl font-bold text-gray-900">{transportationPlans.length}</p>
              </div>
              <Route className="h-8 w-8 text-blue-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Vehicles</p>
                <p className="text-3xl font-bold text-gray-900">{vehicles.length}</p>
              </div>
              <Truck className="h-8 w-8 text-green-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Certified Drivers</p>
                <p className="text-3xl font-bold text-gray-900">{drivers.length}</p>
              </div>
              <User className="h-8 w-8 text-purple-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Safety Score</p>
                <p className="text-3xl font-bold text-gray-900">98%</p>
              </div>
              <Shield className="h-8 w-8 text-orange-600" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Transportation Plans */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search transportation plans..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div className="space-y-6">
              {transportationPlans.map((plan) => {
                const student = students.find(s => s.id === plan.studentId);
                const vehicle = vehicles.find(v => v.id === plan.vehicleId);
                const driver = drivers.find(d => d.id === plan.driverId);

                return (
                  <div key={plan.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-gray-100 rounded-lg">
                          {getTransportIcon(plan.transportationType)}
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">
                            {student?.firstName} {student?.lastName}
                          </h3>
                          <p className="text-sm text-gray-600 capitalize">
                            {plan.transportationType.replace('-', ' ')}
                          </p>
                          <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(plan.status)}`}>
                            {plan.status}
                          </span>
                        </div>
                      </div>
                      <button className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors text-sm">
                        <Settings className="h-4 w-4" />
                        Manage
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <h4 className="text-sm font-semibold text-gray-900 mb-3">Route Information</h4>
                        <div className="space-y-2">
                          <div className="flex items-start gap-2">
                            <MapPin className="h-4 w-4 text-green-500 mt-0.5" />
                            <div>
                              <p className="text-sm font-medium text-gray-700">Pickup</p>
                              <p className="text-sm text-gray-600">{plan.pickupLocation}</p>
                              <p className="text-xs text-gray-500">{plan.pickupTime}</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <MapPin className="h-4 w-4 text-red-500 mt-0.5" />
                            <div>
                              <p className="text-sm font-medium text-gray-700">Drop-off</p>
                              <p className="text-sm text-gray-600">{plan.dropoffLocation}</p>
                              <p className="text-xs text-gray-500">{plan.dropoffTime}</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-gray-900 mb-3">Driver & Vehicle</h4>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4 text-blue-500" />
                            <div>
                              <p className="text-sm font-medium text-gray-700">{driver?.name}</p>
                              <p className="text-xs text-gray-500">{driver?.phone}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Truck className="h-4 w-4 text-green-500" />
                            <div>
                              <p className="text-sm font-medium text-gray-700">Vehicle {vehicle?.id}</p>
                              <p className="text-xs text-gray-500 capitalize">{vehicle?.type} - {vehicle?.capacity} capacity</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Accommodations</h4>
                      <div className="flex flex-wrap gap-2">
                        {plan.accommodations.map((accommodation, index) => (
                          <span key={index} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                            {accommodation}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Emergency Procedures</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {plan.emergencyProcedures.slice(0, 2).map((procedure, index) => (
                          <li key={index} className="flex items-center gap-2">
                            <AlertTriangle className="h-3 w-3 text-red-500" />
                            {procedure}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Vehicle Status */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Vehicle Status</h3>
              <div className="space-y-3">
                {vehicles.map((vehicle) => (
                  <div key={vehicle.id} className="p-3 border border-gray-200 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium text-gray-900">{vehicle.id}</h4>
                      <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(vehicle.status)}`}>
                        {vehicle.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 capitalize">{vehicle.type} - {vehicle.capacity} seats</p>
                    <div className="flex items-center gap-2 mt-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-xs text-gray-600">Wheelchair accessible</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      Next inspection: {new Date(vehicle.nextInspection).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Driver Information */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Certified Drivers</h3>
              <div className="space-y-3">
                {drivers.map((driver) => (
                  <div key={driver.id} className="p-3 border border-gray-200 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium text-gray-900">{driver.name}</h4>
                      <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(driver.status)}`}>
                        {driver.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <Phone className="h-4 w-4 text-gray-500" />
                      <span className="text-sm text-gray-600">{driver.phone}</span>
                    </div>
                    <p className="text-xs text-gray-500">{driver.experience} experience</p>
                    <div className="mt-2">
                      <p className="text-xs font-medium text-gray-700">Certifications:</p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {driver.certifications.map((cert, index) => (
                          <span key={index} className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                            {cert}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Safety Alerts */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Safety Alerts</h3>
              <div className="space-y-3">
                <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm font-medium text-green-800">All Clear</span>
                  </div>
                  <p className="text-xs text-green-700">No safety issues reported</p>
                </div>
                <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm font-medium text-yellow-800">Maintenance Due</span>
                  </div>
                  <p className="text-xs text-yellow-700">Bus-001 inspection due in 5 days</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};