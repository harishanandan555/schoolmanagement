import { AssistiveTechnology, StudentATAssignment } from '../types';

export const mockAssistiveTechnology: AssistiveTechnology[] = [
  {
    id: 'at-1',
    name: 'BigKeys LX Keyboard',
    type: 'computer-access',
    manufacturer: 'Greystone Digital',
    model: 'LX-1000',
    description: 'Large key keyboard with high contrast colors for students with fine motor difficulties',
    compatibility: ['Windows', 'Mac', 'Chromebook'],
    setupInstructions: 'Connect via USB, install driver software, configure key sensitivity in accessibility settings',
    maintenanceSchedule: 'Clean weekly, check connections monthly',
    cost: 149.99,
    fundingSources: ['School District', 'Special Education Fund', 'Medicaid Waiver']
  },
  {
    id: 'at-2',
    name: 'Jelly Bean Switch',
    type: 'computer-access',
    manufacturer: 'AbleNet',
    model: 'JB-001',
    description: 'Large, colorful switch for students with limited mobility to access computers and devices',
    compatibility: ['Switch-adapted devices', 'Tablets', 'Communication devices'],
    setupInstructions: 'Connect to switch interface, position within reach, adjust activation force',
    maintenanceSchedule: 'Check connections weekly, clean surface daily',
    cost: 89.99,
    fundingSources: ['Insurance', 'AT Loan Program', 'Private Foundation']
  },
  {
    id: 'at-3',
    name: 'Tobii Dynavox I-Series',
    type: 'communication',
    manufacturer: 'Tobii Dynavox',
    model: 'I-16',
    description: 'Eye-tracking communication device for students with severe physical limitations',
    compatibility: ['Windows', 'Symbol-based software', 'Text-to-speech'],
    setupInstructions: 'Calibrate eye-tracking, customize vocabulary, mount on wheelchair',
    maintenanceSchedule: 'Calibrate weekly, clean screen daily, software updates monthly',
    cost: 8999.99,
    fundingSources: ['Medicaid', 'Insurance', 'State AT Program', 'Nonprofit Grants']
  },
  {
    id: 'at-4',
    name: 'Rifton Activity Chair',
    type: 'mobility',
    manufacturer: 'Rifton',
    model: 'AC-001',
    description: 'Adaptive seating system providing postural support for classroom activities',
    compatibility: ['Standard desks', 'Adjustable tables', 'Therapy equipment'],
    setupInstructions: 'Adjust height and support levels, secure safety straps, position at desk',
    maintenanceSchedule: 'Check hardware monthly, clean upholstery weekly',
    cost: 1299.99,
    fundingSources: ['School Equipment Fund', 'Physical Therapy Budget', 'Parent Insurance']
  }
];

export const mockStudentATAssignments: StudentATAssignment[] = [
  {
    id: 'assignment-1',
    studentId: 'student-1',
    technologyId: 'at-1',
    assignedDate: '2024-09-15T00:00:00Z',
    status: 'active',
    proficiencyLevel: 75,
    trainingCompleted: true,
    notes: 'Alex has adapted well to the large key keyboard. Typing speed has improved 40% since assignment.'
  },
  {
    id: 'assignment-2',
    studentId: 'student-1',
    technologyId: 'at-2',
    assignedDate: '2024-10-01T00:00:00Z',
    status: 'active',
    proficiencyLevel: 85,
    trainingCompleted: true,
    notes: 'Switch activation is consistent. Using for computer games and communication activities.'
  },
  {
    id: 'assignment-3',
    studentId: 'student-2',
    technologyId: 'at-4',
    assignedDate: '2024-09-01T00:00:00Z',
    status: 'active',
    proficiencyLevel: 90,
    trainingCompleted: true,
    notes: 'Excellent postural support. Maya can now participate in all classroom activities comfortably.'
  },
  {
    id: 'assignment-4',
    studentId: 'student-2',
    technologyId: 'at-3',
    assignedDate: '2024-11-15T00:00:00Z',
    status: 'trial',
    proficiencyLevel: 35,
    trainingCompleted: false,
    notes: 'Currently in 30-day trial period. Maya is learning eye-tracking calibration and basic navigation.'
  }
];