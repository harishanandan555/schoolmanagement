import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useRoleBasedData } from '../hooks/useRoleBasedData';
import { useMockData } from '../hooks/useMockData';
import { 
  Heart, 
  Pill, 
  AlertTriangle, 
  Phone, 
  User, 
  Shield,
  FileText,
  Plus,
  Search,
  Edit,
  Eye,
  Clock,
  Users,
  Activity,
  Stethoscope
} from 'lucide-react';

export const Medical: React.FC = () => {
  const { user } = useAuth();
  const { students, medicalInformation } = useRoleBasedData();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);

  const filteredMedicalInfo = medicalInformation.filter(info => {
    const student = students.find(s => s.id === info.studentId);
    return student && 
      `${student.firstName} ${student.lastName}`.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const totalStudentsWithMedicalInfo = medicalInformation.length;
  const studentsWithMedications = medicalInformation.filter(info => info.medications.length > 0).length;
  const studentsWithAllergies = medicalInformation.filter(info => info.allergies.length > 0).length;
  const studentsWithRestrictions = medicalInformation.filter(info => info.medicalRestrictions.length > 0).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Medical Management</h1>
              <p className="text-gray-600">Secure medical information and health records for students</p>
            </div>
            {(user?.role === 'admin' || user?.role === 'therapist') && (
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Add Medical Record
              </button>
            )}
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Students with Records</p>
                <p className="text-3xl font-bold text-gray-900">{totalStudentsWithMedicalInfo}</p>
              </div>
              <FileText className="h-8 w-8 text-blue-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">On Medications</p>
                <p className="text-3xl font-bold text-gray-900">{studentsWithMedications}</p>
              </div>
              <Pill className="h-8 w-8 text-green-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">With Allergies</p>
                <p className="text-3xl font-bold text-gray-900">{studentsWithAllergies}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">With Restrictions</p>
                <p className="text-3xl font-bold text-gray-900">{studentsWithRestrictions}</p>
              </div>
              <Shield className="h-8 w-8 text-orange-600" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Medical Records List */}
          <div className="lg:col-span-2">
            {/* Search */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by student name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            {/* Medical Records */}
            <div className="space-y-6">
              {filteredMedicalInfo.map((medInfo) => {
                const student = students.find(s => s.id === medInfo.studentId);
                if (!student) return null;

                return (
                  <div key={medInfo.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center gap-4">
                        {student.avatar ? (
                          <img
                            src={student.avatar}
                            alt={`${student.firstName} ${student.lastName}`}
                            className="h-16 w-16 rounded-full object-cover"
                          />
                        ) : (
                          <div className="h-16 w-16 bg-blue-100 rounded-full flex items-center justify-center">
                            <span className="text-blue-600 font-medium text-lg">
                              {student.firstName[0]}{student.lastName[0]}
                            </span>
                          </div>
                        )}
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900">
                            {student.firstName} {student.lastName}
                          </h3>
                          <p className="text-sm text-gray-600">{student.gradeLevel}</p>
                          <p className="text-xs text-gray-500">
                            Last updated: {new Date(medInfo.lastUpdated).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => setSelectedStudent(medInfo.id)}
                          className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors text-sm"
                        >
                          <Eye className="h-4 w-4" />
                          View Full Record
                        </button>
                        {(user?.role === 'admin' || user?.role === 'therapist') && (
                          <button className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors text-sm">
                            <Edit className="h-4 w-4" />
                            Edit
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Quick Overview */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                      <div className="text-center p-3 bg-blue-50 rounded-lg">
                        <Stethoscope className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                        <p className="text-sm font-medium text-blue-800">{medInfo.diagnosis.length}</p>
                        <p className="text-xs text-blue-600">Diagnoses</p>
                      </div>
                      <div className="text-center p-3 bg-green-50 rounded-lg">
                        <Pill className="h-6 w-6 text-green-600 mx-auto mb-2" />
                        <p className="text-sm font-medium text-green-800">{medInfo.medications.length}</p>
                        <p className="text-xs text-green-600">Medications</p>
                      </div>
                      <div className="text-center p-3 bg-red-50 rounded-lg">
                        <AlertTriangle className="h-6 w-6 text-red-600 mx-auto mb-2" />
                        <p className="text-sm font-medium text-red-800">{medInfo.allergies.length}</p>
                        <p className="text-xs text-red-600">Allergies</p>
                      </div>
                      <div className="text-center p-3 bg-orange-50 rounded-lg">
                        <Shield className="h-6 w-6 text-orange-600 mx-auto mb-2" />
                        <p className="text-sm font-medium text-orange-800">{medInfo.medicalRestrictions.length}</p>
                        <p className="text-xs text-orange-600">Restrictions</p>
                      </div>
                    </div>

                    {/* Key Information */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Diagnoses */}
                      <div>
                        <h4 className="text-sm font-semibold text-gray-900 mb-3">Primary Diagnoses</h4>
                        <div className="space-y-2">
                          {medInfo.diagnosis.map((diagnosis, index) => (
                            <div key={index} className="flex items-center gap-2 text-sm">
                              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                              <span className="text-gray-700">{diagnosis}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Critical Alerts */}
                      <div>
                        <h4 className="text-sm font-semibold text-gray-900 mb-3">Critical Alerts</h4>
                        <div className="space-y-2">
                          {medInfo.allergies.length > 0 && (
                            <div className="p-2 bg-red-50 border border-red-200 rounded">
                              <div className="flex items-center gap-2 mb-1">
                                <AlertTriangle className="h-4 w-4 text-red-500" />
                                <span className="text-sm font-medium text-red-800">Allergies</span>
                              </div>
                              <p className="text-xs text-red-700">{medInfo.allergies.join(', ')}</p>
                            </div>
                          )}
                          {medInfo.medicalRestrictions.length > 0 && (
                            <div className="p-2 bg-orange-50 border border-orange-200 rounded">
                              <div className="flex items-center gap-2 mb-1">
                                <Shield className="h-4 w-4 text-orange-500" />
                                <span className="text-sm font-medium text-orange-800">Restrictions</span>
                              </div>
                              <p className="text-xs text-orange-700">{medInfo.medicalRestrictions[0]}</p>
                              {medInfo.medicalRestrictions.length > 1 && (
                                <p className="text-xs text-orange-600">+{medInfo.medicalRestrictions.length - 1} more</p>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Emergency Contacts */}
                    <div className="mt-6 pt-6 border-t border-gray-200">
                      <h4 className="text-sm font-semibold text-gray-900 mb-3">Emergency Contacts</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {medInfo.emergencyContacts.slice(0, 2).map((contact, index) => (
                          <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                            <div className="p-2 bg-blue-100 rounded-full">
                              {contact.isPrimary ? <User className="h-4 w-4 text-blue-600" /> : <Phone className="h-4 w-4 text-blue-600" />}
                            </div>
                            <div>
                              <p className="font-medium text-gray-900 text-sm">{contact.name}</p>
                              <p className="text-xs text-gray-600">{contact.relationship}</p>
                              <p className="text-xs text-gray-600">{contact.phone}</p>
                            </div>
                            {contact.isPrimary && (
                              <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">Primary</span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full flex items-center gap-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                  <Plus className="h-5 w-5 text-blue-600" />
                  <span className="text-sm font-medium">Add Medical Record</span>
                </button>
                <button className="w-full flex items-center gap-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                  <FileText className="h-5 w-5 text-green-600" />
                  <span className="text-sm font-medium">Generate Report</span>
                </button>
                <button className="w-full flex items-center gap-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                  <AlertTriangle className="h-5 w-5 text-red-600" />
                  <span className="text-sm font-medium">View Alerts</span>
                </button>
              </div>
            </div>

            {/* Medical Alerts */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Medical Alerts</h3>
              <div className="space-y-3">
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <AlertTriangle className="h-4 w-4 text-red-500" />
                    <span className="text-sm font-medium text-red-800">Severe Allergies</span>
                  </div>
                  <p className="text-xs text-red-700">2 students with severe allergic reactions</p>
                </div>
                <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="h-4 w-4 text-orange-500" />
                    <span className="text-sm font-medium text-orange-800">Medication Schedule</span>
                  </div>
                  <p className="text-xs text-orange-700">3 students require medication during school hours</p>
                </div>
              </div>
            </div>

            {/* Recent Updates */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Updates</h3>
              <div className="space-y-3">
                {medicalInformation.slice(0, 3).map((info) => {
                  const student = students.find(s => s.id === info.studentId);
                  return (
                    <div key={info.id} className="p-3 border border-gray-200 rounded-lg">
                      <p className="font-medium text-gray-900 text-sm">
                        {student?.firstName} {student?.lastName}
                      </p>
                      <p className="text-xs text-gray-600">
                        Updated {new Date(info.lastUpdated).toLocaleDateString()}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Medical Record Detail Modal */}
        {selectedStudent && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              {(() => {
                const medInfo = medicalInformation.find(m => m.id === selectedStudent);
                const student = medInfo ? students.find(s => s.id === medInfo.studentId) : null;
                if (!medInfo || !student) return null;

                return (
                  <>
                    <div className="p-6 border-b border-gray-200">
                      <div className="flex justify-between items-center">
                        <h2 className="text-2xl font-bold text-gray-900">
                          Medical Record - {student.firstName} {student.lastName}
                        </h2>
                        <button 
                          onClick={() => setSelectedStudent(null)}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          ×
                        </button>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="space-y-8">
                        {/* Diagnoses */}
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-4">Diagnoses</h3>
                          <div className="space-y-2">
                            {medInfo.diagnosis.map((diagnosis, index) => (
                              <div key={index} className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                                <p className="font-medium text-blue-900">{diagnosis}</p>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Medications */}
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-4">Medications</h3>
                          <div className="space-y-4">
                            {medInfo.medications.map((medication, index) => (
                              <div key={index} className="p-4 border border-gray-200 rounded-lg">
                                <div className="grid grid-cols-2 gap-4 mb-3">
                                  <div>
                                    <p className="font-medium text-gray-900">{medication.name}</p>
                                    <p className="text-sm text-gray-600">{medication.dosage} - {medication.frequency}</p>
                                  </div>
                                  <div>
                                    <p className="text-sm font-medium text-gray-700">Prescribed by:</p>
                                    <p className="text-sm text-gray-600">{medication.prescribedBy}</p>
                                  </div>
                                </div>
                                <div>
                                  <p className="text-sm font-medium text-gray-700 mb-1">Administration Times:</p>
                                  <div className="flex gap-2">
                                    {medication.administrationTime.map((time, timeIndex) => (
                                      <span key={timeIndex} className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                                        {time}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                                {medication.sideEffects.length > 0 && (
                                  <div className="mt-3">
                                    <p className="text-sm font-medium text-gray-700 mb-1">Side Effects:</p>
                                    <p className="text-sm text-gray-600">{medication.sideEffects.join(', ')}</p>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Allergies */}
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-4">Allergies</h3>
                          <div className="flex flex-wrap gap-2">
                            {medInfo.allergies.map((allergy, index) => (
                              <span key={index} className="bg-red-100 text-red-800 px-3 py-2 rounded-full text-sm font-medium">
                                {allergy}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Medical Restrictions */}
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-4">Medical Restrictions</h3>
                          <div className="space-y-2">
                            {medInfo.medicalRestrictions.map((restriction, index) => (
                              <div key={index} className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                                <p className="text-orange-900">{restriction}</p>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Equipment Needs */}
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-4">Equipment Needs</h3>
                          <div className="space-y-2">
                            {medInfo.equipmentNeeds.map((equipment, index) => (
                              <div key={index} className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                                <p className="text-purple-900">{equipment}</p>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Emergency Contacts */}
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-4">Emergency Contacts</h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {medInfo.emergencyContacts.map((contact, index) => (
                              <div key={index} className="p-4 border border-gray-200 rounded-lg">
                                <div className="flex justify-between items-start mb-2">
                                  <h4 className="font-medium text-gray-900">{contact.name}</h4>
                                  {contact.isPrimary && (
                                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">Primary</span>
                                  )}
                                </div>
                                <p className="text-sm text-gray-600 mb-1">{contact.relationship}</p>
                                <p className="text-sm text-gray-600 mb-1">{contact.phone}</p>
                                {contact.email && (
                                  <p className="text-sm text-gray-600">{contact.email}</p>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-3 mt-8">
                        <button 
                          onClick={() => setSelectedStudent(null)}
                          className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                        >
                          Close
                        </button>
                        {(user?.role === 'admin' || user?.role === 'therapist') && (
                          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                            Edit Record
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