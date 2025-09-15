import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  Calendar, 
  Users, 
  TrendingUp, 
  CheckCircle,
  AlertCircle,
  Filter,
  Search
} from 'lucide-react';

export const Reports: React.FC = () => {
  const [selectedReport, setSelectedReport] = useState('');
  const [dateRange, setDateRange] = useState('month');
  const [format, setFormat] = useState('pdf');

  const reportTypes = [
    {
      id: 'iep-progress',
      name: 'IEP Progress Report',
      description: 'Detailed progress tracking for all IEP goals',
      icon: TrendingUp,
      category: 'Academic'
    },
    {
      id: 'compliance',
      name: 'Compliance Report',
      description: 'IDEA, Section 504, and ADA compliance status',
      icon: CheckCircle,
      category: 'Compliance'
    },
    {
      id: 'student-summary',
      name: 'Student Summary Report',
      description: 'Comprehensive overview of student progress',
      icon: Users,
      category: 'Academic'
    },
    {
      id: 'therapy-sessions',
      name: 'Therapy Sessions Report',
      description: 'Physical, occupational, and speech therapy tracking',
      icon: FileText,
      category: 'Therapy'
    },
    {
      id: 'attendance',
      name: 'Attendance Report',
      description: 'Student attendance patterns and trends',
      icon: Calendar,
      category: 'Administrative'
    },
    {
      id: 'incidents',
      name: 'Incident Report',
      description: 'Safety incidents and emergency responses',
      icon: AlertCircle,
      category: 'Safety'
    }
  ];

  const recentReports = [
    {
      name: 'Monthly IEP Progress - November 2024',
      type: 'IEP Progress Report',
      date: '2024-11-30',
      format: 'PDF',
      size: '2.4 MB'
    },
    {
      name: 'Q2 Compliance Summary',
      type: 'Compliance Report',
      date: '2024-11-28',
      format: 'Excel',
      size: '1.8 MB'
    },
    {
      name: 'Student Progress Summary - Week 12',
      type: 'Student Summary Report',
      date: '2024-11-25',
      format: 'PDF',
      size: '3.1 MB'
    }
  ];

  const handleGenerateReport = () => {
    if (!selectedReport) return;
    
    // Simulate report generation
    console.log(`Generating ${selectedReport} report for ${dateRange} in ${format} format`);
    alert(`Report generation started! You'll receive an email when it's ready.`);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Reports & Analytics</h1>
          <p className="text-gray-600">Generate comprehensive reports for students, compliance, and operations</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Report Generation */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Generate New Report</h2>
              
              {/* Report Type Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Select Report Type
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {reportTypes.map((report) => {
                    const IconComponent = report.icon;
                    return (
                      <div
                        key={report.id}
                        className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          selectedReport === report.id
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                        onClick={() => setSelectedReport(report.id)}
                      >
                        <div className="flex items-start gap-3">
                          <IconComponent className="h-5 w-5 text-blue-600 mt-0.5" />
                          <div>
                            <h3 className="font-medium text-gray-900">{report.name}</h3>
                            <p className="text-sm text-gray-600 mt-1">{report.description}</p>
                            <span className="inline-block px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full mt-2">
                              {report.category}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Report Options */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date Range
                  </label>
                  <select
                    value={dateRange}
                    onChange={(e) => setDateRange(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="week">Last Week</option>
                    <option value="month">Last Month</option>
                    <option value="quarter">Last Quarter</option>
                    <option value="year">Last Year</option>
                    <option value="custom">Custom Range</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Export Format
                  </label>
                  <select
                    value={format}
                    onChange={(e) => setFormat(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="pdf">PDF</option>
                    <option value="excel">Excel</option>
                    <option value="csv">CSV</option>
                    <option value="word">Word Document</option>
                  </select>
                </div>
              </div>

              {/* Generate Button */}
              <button
                onClick={handleGenerateReport}
                disabled={!selectedReport}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
              >
                <Download className="h-5 w-5" />
                Generate Report
              </button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Users className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Students</p>
                    <p className="text-2xl font-bold text-gray-900">247</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Active IEPs</p>
                    <p className="text-2xl font-bold text-gray-900">189</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <TrendingUp className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Goal Achievement</p>
                    <p className="text-2xl font-bold text-gray-900">78%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Reports */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Recent Reports</h2>
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                  View All
                </button>
              </div>

              <div className="space-y-4">
                {recentReports.map((report, index) => (
                  <div key={index} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900 text-sm mb-1">
                          {report.name}
                        </h3>
                        <p className="text-xs text-gray-600 mb-2">{report.type}</p>
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                          <span>{report.date}</span>
                          <span>{report.format}</span>
                          <span>{report.size}</span>
                        </div>
                      </div>
                      <button className="text-blue-600 hover:text-blue-700 p-1">
                        <Download className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Search Reports */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search reports..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};