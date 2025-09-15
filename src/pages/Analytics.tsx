import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useRoleBasedData } from '../hooks/useRoleBasedData';
import { 
  TrendingUp, 
  BarChart3, 
  PieChart, 
  Target,
  Users,
  BookOpen,
  Calendar,
  Award,
  Filter,
  Download,
  RefreshCw
} from 'lucide-react';

export const Analytics: React.FC = () => {
  const { user } = useAuth();
  const { students, ieps, progressEntries, events } = useRoleBasedData();
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'quarter' | 'year'>('month');
  const [selectedMetric, setSelectedMetric] = useState<string>('progress');

  // Calculate analytics data
  const totalStudents = students.length;
  const activeIEPs = ieps.filter(iep => iep.status === 'active').length;
  const completedGoals = ieps.reduce((sum, iep) => 
    sum + iep.goals.filter(goal => goal.status === 'achieved').length, 0
  );
  const averageProgress = ieps.length > 0 
    ? Math.round(ieps.reduce((sum, iep) => 
        sum + (iep.goals.reduce((goalSum, goal) => goalSum + goal.progress, 0) / iep.goals.length), 0
      ) / ieps.length)
    : 0;

  const goalCategories = ['academic', 'behavioral', 'communication', 'social', 'motor'];
  const goalCategoryData = goalCategories.map(category => {
    const categoryGoals = ieps.flatMap(iep => iep.goals.filter(goal => goal.category === category));
    const avgProgress = categoryGoals.length > 0 
      ? Math.round(categoryGoals.reduce((sum, goal) => sum + goal.progress, 0) / categoryGoals.length)
      : 0;
    return {
      category,
      count: categoryGoals.length,
      progress: avgProgress
    };
  });

  const recentProgress = progressEntries
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 10);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
              <p className="text-gray-600">Data insights and progress tracking for physically challenged students</p>
            </div>
            <div className="flex items-center gap-4">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value as any)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="week">Last Week</option>
                <option value="month">Last Month</option>
                <option value="quarter">Last Quarter</option>
                <option value="year">Last Year</option>
              </select>
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <Download className="h-5 w-5" />
                Export Report
              </button>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Students</p>
                <p className="text-3xl font-bold text-gray-900">{totalStudents}</p>
              </div>
              <Users className="h-8 w-8 text-blue-600" />
            </div>
            <p className="text-sm text-green-600 mt-2">↑ 8% from last month</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active IEPs</p>
                <p className="text-3xl font-bold text-gray-900">{activeIEPs}</p>
              </div>
              <BookOpen className="h-8 w-8 text-green-600" />
            </div>
            <p className="text-sm text-blue-600 mt-2">100% compliance</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Goals Achieved</p>
                <p className="text-3xl font-bold text-gray-900">{completedGoals}</p>
              </div>
              <Target className="h-8 w-8 text-purple-600" />
            </div>
            <p className="text-sm text-green-600 mt-2">↑ 15% this quarter</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Average Progress</p>
                <p className="text-3xl font-bold text-gray-900">{averageProgress}%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-orange-600" />
            </div>
            <p className="text-sm text-green-600 mt-2">Above target</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Goal Categories Chart */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Goal Categories Progress</h3>
              <PieChart className="h-5 w-5 text-gray-400" />
            </div>
            <div className="space-y-4">
              {goalCategoryData.map((data) => (
                <div key={data.category} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 bg-blue-500 rounded"></div>
                    <span className="text-sm font-medium text-gray-700 capitalize">
                      {data.category} ({data.count})
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${data.progress}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-gray-900 w-12 text-right">
                      {data.progress}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Progress */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Recent Progress Updates</h3>
              <BarChart3 className="h-5 w-5 text-gray-400" />
            </div>
            <div className="space-y-4">
              {recentProgress.map((entry) => {
                const student = students.find(s => s.id === entry.studentId);
                return (
                  <div key={entry.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <TrendingUp className="h-4 w-4 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">
                        {student?.firstName} {student?.lastName}
                      </p>
                      <p className="text-sm text-gray-600">{entry.notes}</p>
                      <p className="text-xs text-gray-500">
                        {new Date(entry.date).toLocaleDateString()}
                      </p>
                    </div>
                    {entry.score && (
                      <span className="bg-green-100 text-green-800 text-sm px-2 py-1 rounded-full">
                        {entry.score}%
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Compliance Overview */}
        <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Compliance Overview</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-3xl font-bold text-green-600 mb-2">98%</div>
              <p className="text-sm font-medium text-green-800">IDEA Compliance</p>
              <p className="text-xs text-green-600">Excellent rating</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-3xl font-bold text-blue-600 mb-2">95%</div>
              <p className="text-sm font-medium text-blue-800">Section 504</p>
              <p className="text-xs text-blue-600">Above average</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-3xl font-bold text-purple-600 mb-2">100%</div>
              <p className="text-sm font-medium text-purple-800">ADA Compliance</p>
              <p className="text-xs text-purple-600">Perfect score</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};