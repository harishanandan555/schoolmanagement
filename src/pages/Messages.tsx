import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useRoleBasedData } from '../hooks/useRoleBasedData';
import { 
  MessageSquare, 
  Search, 
  Plus,
  Send,
  Paperclip,
  Star,
  Archive,
  Trash2,
  Filter,
  Users,
  Clock,
  AlertCircle,
  TrendingUp,
  Calendar
} from 'lucide-react';

export const Messages: React.FC = () => {
  const { user } = useAuth();
  const { messages, users } = useRoleBasedData();
  const [selectedMessage, setSelectedMessage] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [messageFilter, setMessageFilter] = useState<string>('all');
  const [showCompose, setShowCompose] = useState(false);

  const userMessages = messages;

  const filteredMessages = userMessages.filter(msg => {
    const sender = users.find(u => u.id === msg.senderId);
    const matchesSearch = msg.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         msg.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         `${sender?.firstName} ${sender?.lastName}`.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = messageFilter === 'all' || 
                         (messageFilter === 'unread' && !msg.isRead) ||
                         (messageFilter === 'urgent' && msg.messageType === 'urgent') ||
                         (messageFilter === 'progress' && msg.messageType === 'progress-update');
    
    return matchesSearch && matchesFilter;
  });

  const getMessageTypeIcon = (type: string) => {
    switch (type) {
      case 'urgent': return <AlertCircle className="h-4 w-4 text-red-500" />;
      case 'progress-update': return <TrendingUp className="h-4 w-4 text-blue-500" />;
      case 'meeting-request': return <Calendar className="h-4 w-4 text-purple-500" />;
      default: return <MessageSquare className="h-4 w-4 text-gray-500" />;
    }
  };

  const getMessageTypeColor = (type: string) => {
    switch (type) {
      case 'urgent': return 'bg-red-100 text-red-800';
      case 'progress-update': return 'bg-blue-100 text-blue-800';
      case 'meeting-request': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return 'Today';
    if (diffDays === 2) return 'Yesterday';
    if (diffDays <= 7) return `${diffDays - 1} days ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Messages</h1>
              <p className="text-gray-600">Secure communication with your therapy team</p>
            </div>
            <button 
              onClick={() => setShowCompose(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              <Plus className="h-5 w-5" />
              Compose
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Message List */}
          <div className="lg:col-span-1">
            {/* Search and Filters */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search messages..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                />
              </div>
              <select
                value={messageFilter}
                onChange={(e) => setMessageFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
              >
                <option value="all">All Messages</option>
                <option value="unread">Unread</option>
                <option value="urgent">Urgent</option>
                <option value="progress">Progress Updates</option>
              </select>
            </div>

            {/* Messages */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="divide-y divide-gray-200">
                {filteredMessages.map((message) => {
                  const sender = users.find(u => u.id === message.senderId);
                  const isSelected = selectedMessage === message.id;
                  
                  return (
                    <div
                      key={message.id}
                      onClick={() => setSelectedMessage(message.id)}
                      className={`p-4 cursor-pointer hover:bg-gray-50 transition-colors ${
                        isSelected ? 'bg-blue-50 border-r-2 border-blue-500' : ''
                      } ${!message.isRead ? 'bg-blue-25' : ''}`}
                    >
                      <div className="flex items-start gap-3">
                        {sender?.avatar ? (
                          <img
                            src={sender.avatar}
                            alt={`${sender.firstName} ${sender.lastName}`}
                            className="h-10 w-10 rounded-full object-cover"
                          />
                        ) : (
                          <div className="h-10 w-10 bg-gray-100 rounded-full flex items-center justify-center">
                            <span className="text-gray-600 font-medium text-sm">
                              {sender?.firstName[0]}{sender?.lastName[0]}
                            </span>
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start mb-1">
                            <p className={`text-sm font-medium truncate ${
                              !message.isRead ? 'text-gray-900' : 'text-gray-700'
                            }`}>
                              {sender?.firstName} {sender?.lastName}
                            </p>
                            <div className="flex items-center gap-1">
                              {getMessageTypeIcon(message.messageType)}
                              <span className="text-xs text-gray-500">
                                {formatDate(message.timestamp)}
                              </span>
                            </div>
                          </div>
                          <p className={`text-sm truncate mb-2 ${
                            !message.isRead ? 'font-medium text-gray-900' : 'text-gray-600'
                          }`}>
                            {message.subject}
                          </p>
                          <p className="text-xs text-gray-500 truncate">
                            {message.content.substring(0, 60)}...
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <span className={`text-xs px-2 py-1 rounded-full ${getMessageTypeColor(message.messageType)}`}>
                              {message.messageType.replace('-', ' ')}
                            </span>
                            {message.attachments && message.attachments.length > 0 && (
                              <Paperclip className="h-3 w-3 text-gray-400" />
                            )}
                            {!message.isRead && (
                              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Message Detail */}
          <div className="lg:col-span-2">
            {selectedMessage ? (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                {(() => {
                  const message = filteredMessages.find(m => m.id === selectedMessage);
                  const sender = users.find(u => u.id === message?.senderId);
                  
                  if (!message) return null;

                  return (
                    <>
                      {/* Message Header */}
                      <div className="p-6 border-b border-gray-200">
                        <div className="flex justify-between items-start mb-4">
                          <div className="flex items-center gap-3">
                            {sender?.avatar ? (
                              <img
                                src={sender.avatar}
                                alt={`${sender.firstName} ${sender.lastName}`}
                                className="h-12 w-12 rounded-full object-cover"
                              />
                            ) : (
                              <div className="h-12 w-12 bg-gray-100 rounded-full flex items-center justify-center">
                                <span className="text-gray-600 font-medium">
                                  {sender?.firstName[0]}{sender?.lastName[0]}
                                </span>
                              </div>
                            )}
                            <div>
                              <h3 className="text-lg font-semibold text-gray-900">
                                {sender?.firstName} {sender?.lastName}
                              </h3>
                              <p className="text-sm text-gray-600 capitalize">{sender?.role}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button className="p-2 text-gray-400 hover:text-yellow-500">
                              <Star className="h-5 w-5" />
                            </button>
                            <button className="p-2 text-gray-400 hover:text-gray-600">
                              <Archive className="h-5 w-5" />
                            </button>
                            <button className="p-2 text-gray-400 hover:text-red-500">
                              <Trash2 className="h-5 w-5" />
                            </button>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <h2 className="text-xl font-semibold text-gray-900">{message.subject}</h2>
                          <div className="flex items-center gap-2">
                            <span className={`text-xs px-2 py-1 rounded-full ${getMessageTypeColor(message.messageType)}`}>
                              {message.messageType.replace('-', ' ')}
                            </span>
                            <span className="text-sm text-gray-500">
                              {new Date(message.timestamp).toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Message Content */}
                      <div className="p-6">
                        <div className="prose max-w-none">
                          <p className="text-gray-700 whitespace-pre-wrap">{message.content}</p>
                        </div>

                        {/* Attachments */}
                        {message.attachments && message.attachments.length > 0 && (
                          <div className="mt-6 pt-6 border-t border-gray-200">
                            <h4 className="text-sm font-medium text-gray-900 mb-3">Attachments</h4>
                            <div className="space-y-2">
                              {message.attachments.map((attachment) => (
                                <div key={attachment.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                  <Paperclip className="h-5 w-5 text-gray-400" />
                                  <div className="flex-1">
                                    <p className="text-sm font-medium text-gray-900">{attachment.fileName}</p>
                                    <p className="text-xs text-gray-500">
                                      {(attachment.fileSize / 1024).toFixed(1)} KB
                                    </p>
                                  </div>
                                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                                    Download
                                  </button>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Reply Section */}
                      <div className="p-6 border-t border-gray-200 bg-gray-50">
                        <div className="flex gap-4">
                          <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <span className="text-blue-600 font-medium text-sm">
                              {user?.firstName[0]}{user?.lastName[0]}
                            </span>
                          </div>
                          <div className="flex-1">
                            <textarea
                              placeholder="Type your reply..."
                              rows={3}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                            />
                            <div className="flex justify-between items-center mt-3">
                              <button className="flex items-center gap-2 text-gray-600 hover:text-gray-700">
                                <Paperclip className="h-4 w-4" />
                                Attach File
                              </button>
                              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                                <Send className="h-4 w-4" />
                                Send Reply
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </>
                  );
                })()}
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 flex items-center justify-center h-96">
                <div className="text-center">
                  <MessageSquare className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Select a message</h3>
                  <p className="text-gray-600">Choose a message from the list to view its contents</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Compose Modal */}
        {showCompose && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-bold text-gray-900">Compose Message</h2>
                  <button 
                    onClick={() => setShowCompose(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ×
                  </button>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">To</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                      <option>Select recipient...</option>
                      {users.filter(u => u.id !== user?.id).map(u => (
                        <option key={u.id} value={u.id}>
                          {u.firstName} {u.lastName} ({u.role})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter subject..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                    <textarea
                      rows={6}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                      placeholder="Type your message..."
                    />
                  </div>
                  <div className="flex justify-between items-center">
                    <button className="flex items-center gap-2 text-gray-600 hover:text-gray-700">
                      <Paperclip className="h-4 w-4" />
                      Attach File
                    </button>
                    <div className="flex gap-3">
                      <button 
                        onClick={() => setShowCompose(false)}
                        className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                        <Send className="h-4 w-4" />
                        Send Message
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};