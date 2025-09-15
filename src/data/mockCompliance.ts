import { ComplianceReport, ComplianceViolation } from '../types';

export const mockComplianceViolations: ComplianceViolation[] = [
  {
    id: 'violation-1',
    type: 'overdue-review',
    severity: 'high',
    description: 'IEP annual review is 15 days overdue for student Alex Smith',
    studentId: 'student-1',
    dueDate: '2025-01-01T00:00:00Z',
    resolved: false
  },
  {
    id: 'violation-2',
    type: 'missing-documentation',
    severity: 'medium',
    description: 'Physical therapy progress notes missing for December 2024',
    studentId: 'student-2',
    dueDate: '2025-01-10T00:00:00Z',
    resolved: true
  },
  {
    id: 'violation-3',
    type: 'accommodation-gap',
    severity: 'critical',
    description: 'Wheelchair accessibility not documented in classroom setup',
    studentId: 'student-1',
    dueDate: '2025-01-20T00:00:00Z',
    resolved: false
  }
];

export const mockComplianceReports: ComplianceReport[] = [
  {
    id: 'report-1',
    schoolId: 'school-1',
    reportType: 'IDEA',
    period: '2024-Q4',
    generatedBy: 'admin-1',
    generatedAt: '2025-01-15T10:00:00Z',
    status: 'submitted',
    data: {
      totalStudents: 2,
      activeIEPs: 2,
      complianceRate: 85,
      violations: mockComplianceViolations,
      recommendations: [
        'Schedule overdue IEP reviews immediately',
        'Implement automated reminder system',
        'Conduct accessibility audit of all classrooms',
        'Provide additional training on documentation requirements'
      ]
    },
    exportFormats: ['PDF', 'Excel']
  },
  {
    id: 'report-2',
    schoolId: 'school-1',
    reportType: 'Section504',
    period: '2024-Annual',
    generatedBy: 'admin-1',
    generatedAt: '2025-01-10T14:30:00Z',
    status: 'approved',
    data: {
      totalStudents: 2,
      activeIEPs: 2,
      complianceRate: 92,
      violations: [],
      recommendations: [
        'Continue current accommodation practices',
        'Expand assistive technology options',
        'Increase parent engagement initiatives'
      ]
    },
    exportFormats: ['PDF', 'CSV']
  }
];