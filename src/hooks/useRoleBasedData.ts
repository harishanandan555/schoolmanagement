import { useMemo } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useMockData } from './useMockData';
import type { 
  Student, 
  IEP, 
  Message, 
  Event, 
  ProgressEntry,
  TherapySession,
  User,
  StudentATAssignment,
  MedicalInformation
} from '../types';

export const useRoleBasedData = () => {
  const { user } = useAuth();
  const { data, isLoading } = useMockData();

  const roleBasedData = useMemo(() => {
    if (!user || isLoading) {
      return {
        students: [],
        ieps: [],
        messages: [],
        events: [],
        progressEntries: [],
        therapySessions: [],
        users: [],
        studentATAssignments: [],
        medicalInformation: [],
        learningModules: data.learningModules,
        resources: data.resources,
        isLoading
      };
    }

    let filteredStudents: Student[] = [];
    let filteredIEPs: IEP[] = [];
    let filteredMessages: Message[] = [];
    let filteredEvents: Event[] = [];
    let filteredProgress: ProgressEntry[] = [];
    let filteredTherapySessions: TherapySession[] = [];
    let filteredUsers: User[] = [];
    let filteredATAssignments: StudentATAssignment[] = [];
    let filteredMedicalInfo: MedicalInformation[] = [];

    switch (user.role) {
      case 'admin':
        // Admins see all data for their school
        filteredStudents = data.students.filter(s => s.schoolId === user.schoolId);
        filteredIEPs = data.ieps.filter(iep => {
          const student = data.students.find(s => s.id === iep.studentId);
          return student?.schoolId === user.schoolId;
        });
        filteredMessages = data.messages.filter(msg => 
          msg.senderId === user.id || msg.recipientIds.includes(user.id)
        );
        filteredEvents = data.events.filter(event => 
          event.organizerId === user.id || event.attendeeIds.includes(user.id)
        );
        filteredProgress = data.progressEntries.filter(entry => {
          const student = data.students.find(s => s.id === entry.studentId);
          return student?.schoolId === user.schoolId;
        });
        filteredTherapySessions = data.therapySessions.filter(session => {
          const student = data.students.find(s => s.id === session.studentId);
          return student?.schoolId === user.schoolId;
        });
        filteredUsers = data.users.filter(u => u.schoolId === user.schoolId);
        filteredATAssignments = data.studentATAssignments?.filter(assignment => {
          const student = data.students.find(s => s.id === assignment.studentId);
          return student?.schoolId === user.schoolId;
        }) || [];
        filteredMedicalInfo = data.medicalInformation?.filter(med => {
          const student = data.students.find(s => s.id === med.studentId);
          return student?.schoolId === user.schoolId;
        }) || [];
        break;

      case 'teacher':
        // Teachers see students assigned to them
        filteredStudents = data.students.filter(s => s.teacherIds.includes(user.id));
        filteredIEPs = data.ieps.filter(iep => {
          const student = data.students.find(s => s.id === iep.studentId);
          return student?.teacherIds.includes(user.id);
        });
        filteredMessages = data.messages.filter(msg => 
          msg.senderId === user.id || msg.recipientIds.includes(user.id)
        );
        filteredEvents = data.events.filter(event => 
          event.organizerId === user.id || event.attendeeIds.includes(user.id)
        );
        filteredProgress = data.progressEntries.filter(entry => {
          const student = data.students.find(s => s.id === entry.studentId);
          return student?.teacherIds.includes(user.id);
        });
        filteredTherapySessions = data.therapySessions.filter(session => {
          const student = data.students.find(s => s.id === session.studentId);
          return student?.teacherIds.includes(user.id);
        });
        filteredUsers = data.users.filter(u => 
          u.schoolId === user.schoolId && 
          (u.role === 'parent' || u.role === 'therapist' || u.role === 'admin')
        );
        filteredATAssignments = data.studentATAssignments?.filter(assignment => {
          const student = data.students.find(s => s.id === assignment.studentId);
          return student?.teacherIds.includes(user.id);
        }) || [];
        filteredMedicalInfo = data.medicalInformation?.filter(med => {
          const student = data.students.find(s => s.id === med.studentId);
          return student?.teacherIds.includes(user.id);
        }) || [];
        break;

      case 'parent':
        // Parents see only their children's data
        filteredStudents = data.students.filter(s => s.parentIds.includes(user.id));
        filteredIEPs = data.ieps.filter(iep => {
          const student = data.students.find(s => s.id === iep.studentId);
          return student?.parentIds.includes(user.id);
        });
        filteredMessages = data.messages.filter(msg => 
          msg.senderId === user.id || msg.recipientIds.includes(user.id)
        );
        filteredEvents = data.events.filter(event => 
          event.attendeeIds.includes(user.id) || 
          event.studentId && data.students.find(s => s.id === event.studentId)?.parentIds.includes(user.id)
        );
        filteredProgress = data.progressEntries.filter(entry => {
          const student = data.students.find(s => s.id === entry.studentId);
          return student?.parentIds.includes(user.id);
        });
        filteredTherapySessions = data.therapySessions.filter(session => {
          const student = data.students.find(s => s.id === session.studentId);
          return student?.parentIds.includes(user.id);
        });
        filteredUsers = data.users.filter(u => {
          // Parents can see teachers, therapists, and admins of their children
          const myChildren = data.students.filter(s => s.parentIds.includes(user.id));
          return myChildren.some(child => 
            child.teacherIds.includes(u.id) || 
            child.therapistIds.includes(u.id) ||
            u.role === 'admin'
          );
        });
        filteredATAssignments = data.studentATAssignments?.filter(assignment => {
          const student = data.students.find(s => s.id === assignment.studentId);
          return student?.parentIds.includes(user.id);
        }) || [];
        filteredMedicalInfo = data.medicalInformation?.filter(med => {
          const student = data.students.find(s => s.id === med.studentId);
          return student?.parentIds.includes(user.id);
        }) || [];
        break;

      case 'student':
        // Students see only their own data
        filteredStudents = data.students.filter(s => s.id === user.id);
        filteredIEPs = data.ieps.filter(iep => iep.studentId === user.id);
        filteredMessages = data.messages.filter(msg => 
          msg.senderId === user.id || msg.recipientIds.includes(user.id)
        );
        filteredEvents = data.events.filter(event => 
          event.attendeeIds.includes(user.id) || event.studentId === user.id
        );
        filteredProgress = data.progressEntries.filter(entry => entry.studentId === user.id);
        filteredTherapySessions = data.therapySessions.filter(session => session.studentId === user.id);
        
        // Students can see their teachers, therapists, parents, and admins
        const studentData = data.students.find(s => s.id === user.id);
        if (studentData) {
          filteredUsers = data.users.filter(u => 
            studentData.teacherIds.includes(u.id) || 
            studentData.therapistIds.includes(u.id) ||
            studentData.parentIds.includes(u.id) ||
            u.role === 'admin'
          );
        }
        filteredATAssignments = data.studentATAssignments?.filter(assignment => 
          assignment.studentId === user.id
        ) || [];
        filteredMedicalInfo = data.medicalInformation?.filter(med => med.studentId === user.id) || [];
        break;

      case 'therapist':
        // Therapists see students assigned to them
        filteredStudents = data.students.filter(s => s.therapistIds.includes(user.id));
        filteredIEPs = data.ieps.filter(iep => {
          const student = data.students.find(s => s.id === iep.studentId);
          return student?.therapistIds.includes(user.id);
        });
        filteredMessages = data.messages.filter(msg => 
          msg.senderId === user.id || msg.recipientIds.includes(user.id)
        );
        filteredEvents = data.events.filter(event => 
          event.organizerId === user.id || event.attendeeIds.includes(user.id)
        );
        filteredProgress = data.progressEntries.filter(entry => {
          const student = data.students.find(s => s.id === entry.studentId);
          return student?.therapistIds.includes(user.id);
        });
        filteredTherapySessions = data.therapySessions.filter(session => 
          session.therapistId === user.id
        );
        filteredUsers = data.users.filter(u => {
          // Therapists can see teachers, parents, and admins of their students
          const myStudents = data.students.filter(s => s.therapistIds.includes(user.id));
          return myStudents.some(student => 
            student.teacherIds.includes(u.id) || 
            student.parentIds.includes(u.id) ||
            u.role === 'admin'
          );
        });
        filteredATAssignments = data.studentATAssignments?.filter(assignment => {
          const student = data.students.find(s => s.id === assignment.studentId);
          return student?.therapistIds.includes(user.id);
        }) || [];
        filteredMedicalInfo = data.medicalInformation?.filter(med => {
          const student = data.students.find(s => s.id === med.studentId);
          return student?.therapistIds.includes(user.id);
        }) || [];
        break;

      default:
        // No access for unknown roles
        break;
    }

    return {
      students: filteredStudents,
      ieps: filteredIEPs,
      messages: filteredMessages,
      events: filteredEvents,
      progressEntries: filteredProgress,
      therapySessions: filteredTherapySessions,
      users: filteredUsers,
      studentATAssignments: filteredATAssignments,
      medicalInformation: filteredMedicalInfo,
      learningModules: data.learningModules,
      resources: data.resources,
      isLoading
    };
  }, [user, data, isLoading]);

  return roleBasedData;
};

// Helper hooks for specific data types
export const useRoleBasedStudents = () => {
  const { students, isLoading } = useRoleBasedData();
  return { students, isLoading };
};

export const useRoleBasedIEPs = () => {
  const { ieps, isLoading } = useRoleBasedData();
  return { ieps, isLoading };
};

export const useRoleBasedMessages = () => {
  const { messages, isLoading } = useRoleBasedData();
  return { messages, isLoading };
};

export const useRoleBasedEvents = () => {
  const { events, isLoading } = useRoleBasedData();
  return { events, isLoading };
};