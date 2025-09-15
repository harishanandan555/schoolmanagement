import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useRoleBasedData } from '../hooks/useRoleBasedData';
import { Users, Search, Filter, Plus, Eye, Edit, FileText, Calendar, Activity, Armchair as Wheelchair, Stethoscope } from 'lucide-react';

export const Students: React.FC = () => {
  const { user } = useAuth();
  const { students, ieps, studentATAssignments, medicalInformation } = useRoleBasedData();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);

  const filteredStudents = students.filter(student =>
    `${student.firstName} ${student.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.gradeLevel.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.disabilities.some(disability => 
      disability.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const getStudentIEP = (studentId: string) => 
    ieps.find(iep => iep.studentId === studentId);

  const getStudentProgress = (studentId: string) => {
    const iep = getStudentIEP(studentId);
    if (!iep) return 0;
    return Math.round(iep.goals.reduce((sum, goal) => sum + goal.progress, 0) / iep.goals.length);
  };

  const getStudentMedicalInfo = (studentId: string) =>
    medicalInformation?.find(med => med.studentId === studentId);

  const getStudentATAssignments = (studentId: string) =>
    studentATAssignments?.filter(assignment => assignment.studentId === studentId) || [];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Students</h1>
              <p className="text-gray-600">Manage physically challenged students and their support plans</p>
            </div>
            {(user?.role === 'admin' || user?.role === 'teacher') && (
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Add Student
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
                placeholder="Search students by name, grade, or disability..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="h-5 w-5" />
              Filters
            </button>
          </div>
        </div>

        {/* Students Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStudents.map((student) => {
            const iep = getStudentIEP(student.id);
            const progress = getStudentProgress(student.id);
            const medicalInfo = getStudentMedicalInfo(student.id);
            const atAssignments = getStudentATAssignments(student.id);

            return (
              <div key={student.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                {/* Student Header */}
                <div className="flex items-center gap-4 mb-4">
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
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {student.firstName} {student.lastName}
                    </h3>
                    <p className="text-sm text-gray-600">{student.gradeLevel}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Wheelchair className="h-4 w-4 text-blue-600" />
                      <span className="text-xs text-blue-600">Physical Support</span>
                    </div>
                  </div>
                </div>

                {/* Disabilities */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Primary Conditions</h4>
                  <div className="flex flex-wrap gap-1">
                    {student.disabilities.map((disability, index) => (
                      <span
                        key={index}
                        className="inline-block bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full"
                      >
                        {disability}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Progress Overview */}
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">IEP Progress</span>
                    <span className="text-sm text-gray-600">{progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                </div>

                {/* Key Stats */}
                <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                  <div className="text-center p-2 bg-gray-50 rounded">
                    <div className="font-semibold text-gray-900">{iep?.goals.length || 0}</div>
                    <div className="text-gray-600">Active Goals</div>
                  </div>
                  <div className="text-center p-2 bg-gray-50 rounded">
                    <div className="font-semibold text-gray-900">{atAssignments.length}</div>
                    <div className="text-gray-600">AT Devices</div>
                  </div>
                </div>

                {/* Medical Alert */}
                {medicalInfo && medicalInfo.medicalRestrictions.length > 0 && (
                  <div className="mb-4 p-2 bg-yellow-50 border border-yellow-200 rounded">
                    <div className="flex items-center gap-2">
                      <Stethoscope className="h-4 w-4 text-yellow-600" />
                      <span className="text-xs font-medium text-yellow-800">
                        Medical Considerations
                      </span>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <button 
                    onClick={() => setSelectedStudent(student.id)}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors text-sm"
                  >
                    <Eye className="h-4 w-4" />
                    View Details
                  </button>
                  {(user?.role === 'admin' || user?.role === 'teacher') && (
                    <button className="flex items-center justify-center gap-2 px-3 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors text-sm">
                      <Edit className="h-4 w-4" />
                      Edit
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredStudents.length === 0 && (
          <div className="text-center py-12">
            <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No students found</h3>
            <p className="text-gray-600">
              {searchTerm ? 'Try adjusting your search criteria' : 'No students have been added yet'}
            </p>
          </div>
        )}

        {/* Student Detail Modal */}
        {selectedStudent && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-gray-900">Student Details</h2>
                  <button 
                    onClick={() => setSelectedStudent(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ×
                  </button>
                </div>
              </div>
              <div className="p-6">
                {/* Student detail content would go here */}
                <p className="text-gray-600">Detailed student information, IEP goals, therapy sessions, and progress tracking would be displayed here.</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};