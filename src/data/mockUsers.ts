import { User, Student, School } from '../types';

export const mockSchools: School[] = [
  {
    id: 'school-1',
    name: 'Lincoln Elementary School',
    district: 'Springfield School District',
    address: '123 Education Lane',
    city: 'Springfield',
    state: 'IL',
    zipCode: '62701',
    phone: '(217) 555-0123',
    principalId: 'admin-1',
    studentCount: 450,
    teacherCount: 25
  },
  {
    id: 'school-2',
    name: 'Washington Middle School',
    district: 'Springfield School District',
    address: '456 Learning Ave',
    city: 'Springfield',
    state: 'IL',
    zipCode: '62702',
    phone: '(217) 555-0456',
    principalId: 'admin-2',
    studentCount: 650,
    teacherCount: 35
  }
];

export const mockUsers: User[] = [
  {
    id: 'admin-1',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@lincoln.edu',
    role: 'admin',
    schoolId: 'school-1',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150',
    createdAt: '2024-01-15T08:00:00Z',
    lastLogin: '2025-01-15T09:30:00Z',
    isActive: true
  },
  {
    id: 'teacher-1',
    firstName: 'Michael',
    lastName: 'Chen',
    email: 'michael.chen@lincoln.edu',
    role: 'teacher',
    schoolId: 'school-1',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150',
    createdAt: '2024-02-01T08:00:00Z',
    lastLogin: '2025-01-15T08:15:00Z',
    isActive: true
  },
  {
    id: 'teacher-2',
    firstName: 'Emily',
    lastName: 'Rodriguez',
    email: 'emily.rodriguez@lincoln.edu',
    role: 'teacher',
    schoolId: 'school-1',
    avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=150',
    createdAt: '2024-02-15T08:00:00Z',
    lastLogin: '2025-01-15T07:45:00Z',
    isActive: true
  },
  {
    id: 'parent-1',
    firstName: 'David',
    lastName: 'Smith',
    email: 'david.smith@email.com',
    role: 'parent',
    avatar: 'https://images.pexels.com/photos/1438081/pexels-photo-1438081.jpeg?auto=compress&cs=tinysrgb&w=150',
    createdAt: '2024-03-01T08:00:00Z',
    lastLogin: '2025-01-15T19:20:00Z',
    isActive: true
  },
  {
    id: 'parent-2',
    firstName: 'Lisa',
    lastName: 'Williams',
    email: 'lisa.williams@email.com',
    role: 'parent',
    avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=150',
    createdAt: '2024-03-15T08:00:00Z',
    lastLogin: '2025-01-15T18:45:00Z',
    isActive: true
  },
  {
    id: 'therapist-1',
    firstName: 'Dr. Amanda',
    lastName: 'Thompson',
    email: 'amanda.thompson@therapy.com',
    role: 'therapist',
    avatar: 'https://images.pexels.com/photos/1239288/pexels-photo-1239288.jpeg?auto=compress&cs=tinysrgb&w=150',
    createdAt: '2024-01-20T08:00:00Z',
    lastLogin: '2025-01-15T10:00:00Z',
    isActive: true
  },
  {
    id: 'therapist-2',
    firstName: 'James',
    lastName: 'Parker',
    email: 'james.parker@speechtherapy.com',
    role: 'therapist',
    avatar: 'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=150',
    createdAt: '2024-02-10T08:00:00Z',
    lastLogin: '2025-01-15T11:15:00Z',
    isActive: true
  }
];

export const mockStudents: Student[] = [
  {
    id: 'student-1',
    firstName: 'Alex',
    lastName: 'Smith',
    email: 'alex.smith.student@lincoln.edu',
    role: 'student',
    schoolId: 'school-1',
    avatar: 'https://images.pexels.com/photos/1542085/pexels-photo-1542085.jpeg?auto=compress&cs=tinysrgb&w=150',
    createdAt: '2024-03-01T08:00:00Z',
    lastLogin: '2025-01-15T15:30:00Z',
    isActive: true,
    gradeLevel: '3rd Grade',
    disabilities: ['Cerebral Palsy', 'Fine Motor Impairment'],
    accommodations: [
      'Adaptive keyboard and mouse',
      'Wheelchair accessible seating',
      'Switch-activated devices',
      'Extended time for physical tasks',
      'Occupational therapy support'
    ],
    parentIds: ['parent-1'],
    teacherIds: ['teacher-1'],
    therapistIds: ['therapist-1', 'therapist-2'],
    currentIEP: 'iep-1'
  },
  {
    id: 'student-2',
    firstName: 'Maya',
    lastName: 'Williams',
    email: 'maya.williams.student@lincoln.edu',
    role: 'student',
    schoolId: 'school-1',
    avatar: 'https://images.pexels.com/photos/1102341/pexels-photo-1102341.jpeg?auto=compress&cs=tinysrgb&w=150',
    createdAt: '2024-03-15T08:00:00Z',
    lastLogin: '2025-01-15T14:45:00Z',
    isActive: true,
    gradeLevel: '4th Grade',
    disabilities: ['Spina Bifida', 'Mobility Impairment'],
    accommodations: [
      'Wheelchair accessibility',
      'Adaptive physical education',
      'Modified writing tools',
      'Physical therapy integration',
      'Bathroom assistance as needed'
    ],
    parentIds: ['parent-2'],
    teacherIds: ['teacher-2'],
    therapistIds: ['therapist-1'],
    currentIEP: 'iep-2'
  }
];