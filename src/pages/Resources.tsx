import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useMockData } from '../hooks/useMockData';
import { 
  BookOpen, 
  Search, 
  Filter,
  ExternalLink,
  Download,
  Star,
  MapPin,
  Phone,
  Mail,
  Globe,
  Shield,
  FileText,
  Video,
  Link as LinkIcon,
  Users,
  Building,
  Heart,
  Stethoscope
} from 'lucide-react';

export const Resources: React.FC = () => {
  const { user } = useAuth();
  const { data } = useMockData();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'resources' | 'providers'>('resources');

  const filteredResources = data.resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const filteredProviders = data.serviceProviders.filter(provider => {
    const matchesSearch = provider.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         provider.services.some(service => service.toLowerCase().includes(searchTerm.toLowerCase())) ||
                         provider.specializations.some(spec => spec.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesSearch;
  });

  const getContentTypeIcon = (type: string) => {
    switch (type) {
      case 'pdf': return <FileText className="h-5 w-5 text-red-500" />;
      case 'video': return <Video className="h-5 w-5 text-blue-500" />;
      case 'website': return <LinkIcon className="h-5 w-5 text-green-500" />;
      default: return <BookOpen className="h-5 w-5 text-gray-500" />;
    }
  };

  const getProviderTypeIcon = (type: string) => {
    switch (type) {
      case 'therapy-center': return <Building className="h-5 w-5 text-blue-500" />;
      case 'private-practice': return <Stethoscope className="h-5 w-5 text-green-500" />;
      case 'clinic': return <Heart className="h-5 w-5 text-red-500" />;
      case 'support-group': return <Users className="h-5 w-5 text-purple-500" />;
      default: return <Building className="h-5 w-5 text-gray-500" />;
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Resource Hub</h1>
          <p className="text-gray-600">Educational resources and service providers for physically challenged students</p>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('resources')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'resources'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Educational Resources ({data.resources.length})
              </button>
              <button
                onClick={() => setActiveTab('providers')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'providers'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Service Providers ({data.serviceProviders.length})
              </button>
            </nav>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder={activeTab === 'resources' ? "Search resources..." : "Search providers..."}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            {activeTab === 'resources' && (
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Categories</option>
                <option value="parent-guide">Parent Guides</option>
                <option value="therapy-technique">Therapy Techniques</option>
                <option value="government-program">Government Programs</option>
                <option value="educational">Educational</option>
              </select>
            )}
          </div>
        </div>

        {/* Resources Tab */}
        {activeTab === 'resources' && (
          <div className="space-y-6">
            {filteredResources.map((resource) => (
              <div key={resource.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-gray-100 rounded-lg">
                      {getContentTypeIcon(resource.contentType)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-xl font-semibold text-gray-900">{resource.title}</h3>
                        {resource.isVerified && (
                          <Shield className="h-5 w-5 text-green-500" title="Verified Resource" />
                        )}
                      </div>
                      <p className="text-gray-600 mb-3">{resource.description}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>By {resource.author}</span>
                        <span>•</span>
                        <span>{new Date(resource.publishedDate).toLocaleDateString()}</span>
                        <span>•</span>
                        <div className="flex items-center gap-1">
                          {renderStars(Math.floor(resource.rating))}
                          <span className="ml-1">{resource.rating}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                      {resource.category.replace('-', ' ')}
                    </span>
                    <span className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full">
                      {resource.contentType.toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {resource.tags.map((tag, index) => (
                    <span key={index} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Content Preview */}
                {resource.content && (
                  <div className="bg-gray-50 p-4 rounded-lg mb-4">
                    <p className="text-sm text-gray-700">
                      {resource.content.substring(0, 200)}...
                    </p>
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    {resource.url && (
                      <a
                        href={resource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm font-medium"
                      >
                        {resource.contentType === 'pdf' ? (
                          <>
                            <Download className="h-4 w-4" />
                            Download PDF
                          </>
                        ) : (
                          <>
                            <ExternalLink className="h-4 w-4" />
                            View Resource
                          </>
                        )}
                      </a>
                    )}
                  </div>
                  {resource.state && (
                    <span className="text-xs text-gray-500">
                      <MapPin className="h-3 w-3 inline mr-1" />
                      {resource.state} specific
                    </span>
                  )}
                </div>
              </div>
            ))}

            {filteredResources.length === 0 && (
              <div className="text-center py-12">
                <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No resources found</h3>
                <p className="text-gray-600">Try adjusting your search criteria</p>
              </div>
            )}
          </div>
        )}

        {/* Service Providers Tab */}
        {activeTab === 'providers' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProviders.map((provider) => (
              <div key={provider.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-gray-100 rounded-lg">
                    {getProviderTypeIcon(provider.type)}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{provider.name}</h3>
                    <p className="text-sm text-gray-600 capitalize mb-2">{provider.type.replace('-', ' ')}</p>
                    <div className="flex items-center gap-1 mb-2">
                      {renderStars(Math.floor(provider.rating))}
                      <span className="text-sm text-gray-600 ml-1">{provider.rating}</span>
                    </div>
                  </div>
                </div>

                {/* Services */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Services</h4>
                  <div className="flex flex-wrap gap-1">
                    {provider.services.map((service, index) => (
                      <span key={index} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                        {service}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Specializations */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Specializations</h4>
                  <div className="flex flex-wrap gap-1">
                    {provider.specializations.slice(0, 3).map((spec, index) => (
                      <span key={index} className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                        {spec}
                      </span>
                    ))}
                    {provider.specializations.length > 3 && (
                      <span className="text-xs text-gray-500">+{provider.specializations.length - 3} more</span>
                    )}
                  </div>
                </div>

                {/* Contact Info */}
                <div className="space-y-2 mb-4 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>{provider.address}, {provider.city}, {provider.state} {provider.zipCode}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    <span>{provider.phone}</span>
                  </div>
                  {provider.email && (
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      <span>{provider.email}</span>
                    </div>
                  )}
                  {provider.website && (
                    <div className="flex items-center gap-2">
                      <Globe className="h-4 w-4" />
                      <a href={provider.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700">
                        Visit Website
                      </a>
                    </div>
                  )}
                </div>

                {/* Insurance */}
                {provider.acceptsInsurance && (
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Insurance Accepted</h4>
                    <div className="flex flex-wrap gap-1">
                      {provider.insuranceTypes.slice(0, 3).map((insurance, index) => (
                        <span key={index} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                          {insurance}
                        </span>
                      ))}
                      {provider.insuranceTypes.length > 3 && (
                        <span className="text-xs text-gray-500">+{provider.insuranceTypes.length - 3} more</span>
                      )}
                    </div>
                  </div>
                )}

                {/* Languages */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Languages</h4>
                  <div className="flex flex-wrap gap-1">
                    {provider.languages.map((language, index) => (
                      <span key={index} className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded">
                        {language}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm">
                    Contact Provider
                  </button>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                    Save
                  </button>
                </div>
              </div>
            ))}

            {filteredProviders.length === 0 && (
              <div className="col-span-2 text-center py-12">
                <Building className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No providers found</h3>
                <p className="text-gray-600">Try adjusting your search criteria</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};