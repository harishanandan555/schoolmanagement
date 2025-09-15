import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useRoleBasedData } from '../hooks/useRoleBasedData';
import { 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight,
  Plus,
  Clock,
  MapPin,
  Users,
  Video,
  AlertCircle,
  CheckCircle,
  Eye
} from 'lucide-react';

export const Calendar: React.FC = () => {
  const { user } = useAuth();
  const { events, users } = useRoleBasedData();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'month' | 'week' | 'day'>('month');

  const userEvents = events;

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'iep-meeting': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'parent-conference': return 'bg-green-100 text-green-800 border-green-200';
      case 'therapy-session': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'school-event': return 'bg-orange-100 text-orange-800 border-orange-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'in-progress': return <Clock className="h-4 w-4 text-blue-500" />;
      case 'cancelled': return <AlertCircle className="h-4 w-4 text-red-500" />;
      default: return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString([], { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    
    return days;
  };

  const getEventsForDate = (date: Date) => {
    return userEvents.filter(event => {
      const eventDate = new Date(event.startDate);
      return eventDate.toDateString() === date.toDateString();
    });
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
  };

  const days = getDaysInMonth(currentDate);
  const monthYear = currentDate.toLocaleDateString([], { month: 'long', year: 'numeric' });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Calendar</h1>
              <p className="text-gray-600">Manage IEP meetings, therapy sessions, and school events</p>
            </div>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
              <Plus className="h-5 w-5" />
              Schedule Event
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Calendar */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              {/* Calendar Header */}
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-gray-900">{monthYear}</h2>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setViewMode('month')}
                        className={`px-3 py-1 rounded text-sm ${
                          viewMode === 'month' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        Month
                      </button>
                      <button
                        onClick={() => setViewMode('week')}
                        className={`px-3 py-1 rounded text-sm ${
                          viewMode === 'week' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        Week
                      </button>
                      <button
                        onClick={() => setViewMode('day')}
                        className={`px-3 py-1 rounded text-sm ${
                          viewMode === 'day' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        Day
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => navigateMonth('prev')}
                        className="p-2 hover:bg-gray-100 rounded"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => setCurrentDate(new Date())}
                        className="px-3 py-1 text-sm text-blue-600 hover:bg-blue-50 rounded"
                      >
                        Today
                      </button>
                      <button
                        onClick={() => navigateMonth('next')}
                        className="p-2 hover:bg-gray-100 rounded"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Calendar Grid */}
              <div className="p-6">
                {/* Day Headers */}
                <div className="grid grid-cols-7 gap-1 mb-4">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="p-2 text-center text-sm font-medium text-gray-500">
                      {day}
                    </div>
                  ))}
                </div>

                {/* Calendar Days */}
                <div className="grid grid-cols-7 gap-1">
                  {days.map((day, index) => {
                    if (!day) {
                      return <div key={index} className="h-24"></div>;
                    }

                    const dayEvents = getEventsForDate(day);
                    const isToday = day.toDateString() === new Date().toDateString();

                    return (
                      <div
                        key={index}
                        className={`h-24 p-1 border border-gray-200 rounded ${
                          isToday ? 'bg-blue-50 border-blue-200' : 'hover:bg-gray-50'
                        }`}
                      >
                        <div className={`text-sm font-medium mb-1 ${
                          isToday ? 'text-blue-600' : 'text-gray-900'
                        }`}>
                          {day.getDate()}
                        </div>
                        <div className="space-y-1">
                          {dayEvents.slice(0, 2).map(event => (
                            <div
                              key={event.id}
                              onClick={() => setSelectedEvent(event.id)}
                              className={`text-xs p-1 rounded cursor-pointer truncate ${getEventTypeColor(event.type)}`}
                            >
                              {formatTime(event.startDate)} {event.title}
                            </div>
                          ))}
                          {dayEvents.length > 2 && (
                            <div className="text-xs text-gray-500">
                              +{dayEvents.length - 2} more
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Events */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Events</h3>
              <div className="space-y-3">
                {userEvents
                  .filter(event => new Date(event.startDate) > new Date() && event.status === 'scheduled')
                  .slice(0, 5)
                  .map(event => (
                    <div
                      key={event.id}
                      onClick={() => setSelectedEvent(event.id)}
                      className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium text-gray-900 text-sm">{event.title}</h4>
                        {getStatusIcon(event.status)}
                      </div>
                      <div className="text-xs text-gray-600 space-y-1">
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {formatDate(event.startDate)}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {event.location}
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* Event Types Legend */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Event Types</h3>
              <div className="space-y-2">
                {[
                  { type: 'iep-meeting', label: 'IEP Meetings' },
                  { type: 'parent-conference', label: 'Parent Conferences' },
                  { type: 'therapy-session', label: 'Therapy Sessions' },
                  { type: 'school-event', label: 'School Events' }
                ].map(({ type, label }) => (
                  <div key={type} className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded ${getEventTypeColor(type).split(' ')[0]}`}></div>
                    <span className="text-sm text-gray-700">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Event Detail Modal */}
        {selectedEvent && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              {(() => {
                const event = userEvents.find(e => e.id === selectedEvent);
                if (!event) return null;

                const organizer = users.find(u => u.id === event.organizerId);
                const attendees = users.filter(u => event.attendeeIds.includes(u.id));

                return (
                  <>
                    <div className="p-6 border-b border-gray-200">
                      <div className="flex justify-between items-start">
                        <div>
                          <h2 className="text-2xl font-bold text-gray-900 mb-2">{event.title}</h2>
                          <div className="flex items-center gap-2">
                            <span className={`text-xs px-2 py-1 rounded-full ${getEventTypeColor(event.type)}`}>
                              {event.type.replace('-', ' ')}
                            </span>
                            {getStatusIcon(event.status)}
                            <span className="text-sm text-gray-600 capitalize">{event.status}</span>
                          </div>
                        </div>
                        <button 
                          onClick={() => setSelectedEvent(null)}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          ×
                        </button>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="space-y-6">
                        {/* Event Details */}
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-3">Event Details</h3>
                          <div className="space-y-3">
                            <div className="flex items-center gap-3">
                              <Clock className="h-5 w-5 text-gray-400" />
                              <div>
                                <p className="font-medium">{formatDate(event.startDate)}</p>
                                <p className="text-sm text-gray-600">
                                  {formatTime(event.startDate)} - {formatTime(event.endDate)}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <MapPin className="h-5 w-5 text-gray-400" />
                              <span>{event.location}</span>
                            </div>
                            {event.meetingLink && (
                              <div className="flex items-center gap-3">
                                <Video className="h-5 w-5 text-gray-400" />
                                <a 
                                  href={event.meetingLink} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className="text-blue-600 hover:text-blue-700"
                                >
                                  Join Video Meeting
                                </a>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Description */}
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
                          <p className="text-gray-700">{event.description}</p>
                        </div>

                        {/* Organizer */}
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-3">Organizer</h3>
                          <div className="flex items-center gap-3">
                            {organizer?.avatar ? (
                              <img
                                src={organizer.avatar}
                                alt={`${organizer.firstName} ${organizer.lastName}`}
                                className="h-10 w-10 rounded-full object-cover"
                              />
                            ) : (
                              <div className="h-10 w-10 bg-gray-100 rounded-full flex items-center justify-center">
                                <span className="text-gray-600 font-medium text-sm">
                                  {organizer?.firstName[0]}{organizer?.lastName[0]}
                                </span>
                              </div>
                            )}
                            <div>
                              <p className="font-medium">{organizer?.firstName} {organizer?.lastName}</p>
                              <p className="text-sm text-gray-600 capitalize">{organizer?.role}</p>
                            </div>
                          </div>
                        </div>

                        {/* Attendees */}
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-3">
                            Attendees ({attendees.length})
                          </h3>
                          <div className="space-y-2">
                            {attendees.map(attendee => (
                              <div key={attendee.id} className="flex items-center gap-3">
                                {attendee.avatar ? (
                                  <img
                                    src={attendee.avatar}
                                    alt={`${attendee.firstName} ${attendee.lastName}`}
                                    className="h-8 w-8 rounded-full object-cover"
                                  />
                                ) : (
                                  <div className="h-8 w-8 bg-gray-100 rounded-full flex items-center justify-center">
                                    <span className="text-gray-600 font-medium text-xs">
                                      {attendee.firstName[0]}{attendee.lastName[0]}
                                    </span>
                                  </div>
                                )}
                                <div>
                                  <p className="text-sm font-medium">{attendee.firstName} {attendee.lastName}</p>
                                  <p className="text-xs text-gray-600 capitalize">{attendee.role}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Agenda */}
                        {event.agenda && event.agenda.length > 0 && (
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-3">Agenda</h3>
                            <ul className="space-y-2">
                              {event.agenda.map((item, index) => (
                                <li key={index} className="flex items-start gap-2">
                                  <span className="text-blue-600 font-medium">{index + 1}.</span>
                                  <span className="text-gray-700">{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      <div className="flex gap-3 mt-8">
                        <button 
                          onClick={() => setSelectedEvent(null)}
                          className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                        >
                          Close
                        </button>
                        {(user?.role === 'admin' || user?.role === 'teacher' || event.organizerId === user?.id) && (
                          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                            Edit Event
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