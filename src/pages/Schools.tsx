import React, { useState } from 'react';
import { School, Users, MapPin, Phone, Mail, DollarSign, CheckCircle, AlertTriangle, Building, Armchair as Wheelchair, Car, Stethoscope } from 'lucide-react';

export function Schools() {
  const [selectedSchool, setSelectedSchool] = useState<string | null>(null);

  const schools = [
    {
      id: '1',
      name: 'Lincoln Elementary School',
      address: '123 Main St, Springfield, IL 62701',
      phone: '(217) 555-0123',
      email: 'info@lincoln.edu',
      principal: 'Dr. Sarah Johnson',
      studentCount: 450,
      specialEdCount: 85,
      budget: 2500000,
      complianceScore: 95,
      facilities: {
        accessibleClassrooms: 24,
        therapyRooms: 4,
        adaptiveLab: 1,
        accessibleGym: 1,
        elevators: 2,
        ramps: 8
      },
      programs: [
        'Physical Therapy',
        'Occupational Therapy',
        'Adaptive PE',
        'Assistive Technology',
        'Speech Therapy'
      ]
    },
    {
      id: '2',
      name: 'Roosevelt Middle School',
      address: '456 Oak Ave, Springfield, IL 62702',
      phone: '(217) 555-0456',
      email: 'contact@roosevelt.edu',
      principal: 'Mr. Michael Chen',
      studentCount: 680,
      specialEdCount: 120,
      budget: 3200000,
      complianceScore: 92,
      facilities: {
        accessibleClassrooms: 32,
        therapyRooms: 6,
        adaptiveLab: 2,
        accessibleGym: 1,
        elevators: 3,
        ramps: 12
      },
      programs: [
        'Physical Therapy',
        'Occupational Therapy',
        'Adaptive PE',
        'Assistive Technology',
        'Speech Therapy',
        'Transition Services'
      ]
    },
    {
      id: '3',
      name: 'Washington High School',
      address: '789 Pine St, Springfield, IL 62703',
      phone: '(217) 555-0789',
      email: 'admin@washington.edu',
      principal: 'Ms. Emily Rodriguez',
      studentCount: 1200,
      specialEdCount: 180,
      budget: 4800000,
      complianceScore: 98,
      facilities: {
        accessibleClassrooms: 48,
        therapyRooms: 8,
        adaptiveLab: 3,
        accessibleGym: 2,
        elevators: 4,
        ramps: 16
      },
      programs: [
        'Physical Therapy',
        'Occupational Therapy',
        'Adaptive PE',
        'Assistive Technology',
        'Speech Therapy',
        'Transition Services',
        'Vocational Training'
      ]
    }
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">School Management</h1>
        <p className="text-gray-600">Manage schools, facilities, and special education programs</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* School List */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Schools</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {schools.map((school) => (
                <div
                  key={school.id}
                  className={`p-4 cursor-pointer hover:bg-gray-50 transition-colors ${
                    selectedSchool === school.id ? 'bg-blue-50 border-r-4 border-blue-500' : ''
                  }`}
                  onClick={() => setSelectedSchool(school.id)}
                >
                  <div className="flex items-start space-x-3">
                    <School className="w-5 h-5 text-blue-600 mt-1" />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-gray-900 truncate">
                        {school.name}
                      </h3>
                      <p className="text-sm text-gray-500">{school.principal}</p>
                      <div className="flex items-center mt-1 space-x-4">
                        <span className="text-xs text-gray-500">
                          {school.studentCount} students
                        </span>
                        <span className="text-xs text-gray-500">
                          {school.specialEdCount} special ed
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center">
                      {school.complianceScore >= 95 ? (
                        <CheckCircle className="w-4 h-4 text-green-500" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-yellow-500" />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* School Details */}
        <div className="lg:col-span-2">
          {selectedSchool ? (
            (() => {
              const school = schools.find(s => s.id === selectedSchool);
              if (!school) return null;

              return (
                <div className="space-y-6">
                  {/* School Header */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900">{school.name}</h2>
                        <p className="text-gray-600 mt-1">{school.principal}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-500">Compliance Score:</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          school.complianceScore >= 95 
                            ? 'bg-green-100 text-green-800'
                            : school.complianceScore >= 90
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {school.complianceScore}%
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">{school.address}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Phone className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">{school.phone}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Mail className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">{school.email}</span>
                      </div>
                    </div>
                  </div>

                  {/* Statistics */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                      <div className="flex items-center">
                        <Users className="w-8 h-8 text-blue-600" />
                        <div className="ml-3">
                          <p className="text-sm font-medium text-gray-500">Total Students</p>
                          <p className="text-2xl font-bold text-gray-900">{school.studentCount}</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                      <div className="flex items-center">
                        <Wheelchair className="w-8 h-8 text-green-600" />
                        <div className="ml-3">
                          <p className="text-sm font-medium text-gray-500">Special Ed Students</p>
                          <p className="text-2xl font-bold text-gray-900">{school.specialEdCount}</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                      <div className="flex items-center">
                        <DollarSign className="w-8 h-8 text-purple-600" />
                        <div className="ml-3">
                          <p className="text-sm font-medium text-gray-500">Annual Budget</p>
                          <p className="text-2xl font-bold text-gray-900">
                            ${(school.budget / 1000000).toFixed(1)}M
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Facilities */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Accessibility Facilities</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div className="flex items-center space-x-2">
                        <Building className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">
                          {school.facilities.accessibleClassrooms} Accessible Classrooms
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Stethoscope className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">
                          {school.facilities.therapyRooms} Therapy Rooms
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Building className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">
                          {school.facilities.adaptiveLab} Adaptive Lab
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Building className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">
                          {school.facilities.accessibleGym} Accessible Gym
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Car className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">
                          {school.facilities.elevators} Elevators
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Wheelchair className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">
                          {school.facilities.ramps} Ramps
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Programs */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Special Education Programs</h3>
                    <div className="flex flex-wrap gap-2">
                      {school.programs.map((program, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                        >
                          {program}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })()
          ) : (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
              <School className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Select a School</h3>
              <p className="text-gray-500">Choose a school from the list to view details and manage facilities</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}