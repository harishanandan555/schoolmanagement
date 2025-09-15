import { useState, useEffect } from 'react';
import { mockData } from '../data';
import type { 
  User, 
  Student, 
  IEP, 
  Message, 
  Notification, 
  LearningModule, 
  ProgressEntry,
  Resource,
  Event
} from '../types';

// Custom hook for accessing mock data with loading states
export const useMockData = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  return {
    data: mockData,
    isLoading
  };
};

// Specific hooks for different data types
export const useStudents = (): { students: Student[], isLoading: boolean } => {
  const { data, isLoading } = useMockData();
  return { students: data.students, isLoading };
};

export const useUsers = (): { users: User[], isLoading: boolean } => {
  const { data, isLoading } = useMockData();
  return { users: data.users, isLoading };
};

export const useIEPs = (): { ieps: IEP[], isLoading: boolean } => {
  const { data, isLoading } = useMockData();
  return { ieps: data.ieps, isLoading };
};

export const useMessages = (userId?: string): { messages: Message[], isLoading: boolean } => {
  const { data, isLoading } = useMockData();
  const filteredMessages = userId 
    ? data.messages.filter(msg => 
        msg.senderId === userId || msg.recipientIds.includes(userId)
      )
    : data.messages;
  
  return { messages: filteredMessages, isLoading };
};

export const useNotifications = (userId?: string): { notifications: Notification[], isLoading: boolean } => {
  const { data, isLoading } = useMockData();
  const filteredNotifications = userId 
    ? data.notifications.filter(notif => notif.userId === userId)
    : data.notifications;
  
  return { notifications: filteredNotifications, isLoading };
};

export const useLearningModules = (): { modules: LearningModule[], isLoading: boolean } => {
  const { data, isLoading } = useMockData();
  return { modules: data.learningModules, isLoading };
};

export const useProgress = (studentId?: string): { progress: ProgressEntry[], isLoading: boolean } => {
  const { data, isLoading } = useMockData();
  const filteredProgress = studentId 
    ? data.progressEntries.filter(entry => entry.studentId === studentId)
    : data.progressEntries;
  
  return { progress: filteredProgress, isLoading };
};

export const useResources = (category?: string): { resources: Resource[], isLoading: boolean } => {
  const { data, isLoading } = useMockData();
  const filteredResources = category 
    ? data.resources.filter(resource => resource.category === category)
    : data.resources;
  
  return { resources: filteredResources, isLoading };
};

export const useEvents = (userId?: string): { events: Event[], isLoading: boolean } => {
  const { data, isLoading } = useMockData();
  const filteredEvents = userId 
    ? data.events.filter(event => 
        event.organizerId === userId || event.attendeeIds.includes(userId)
      )
    : data.events;
  
  return { events: filteredEvents, isLoading };
};