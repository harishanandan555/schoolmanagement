import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard,
  Users,
  FileText,
  MessageSquare,
  BookOpen,
  Calendar,
  Stethoscope,
  Monitor,
  Heart,
  DollarSign,
  TrendingUp,
  FileBarChart,
  Settings,
  Building,
  Truck,
  AlertTriangle,
  GraduationCap,
  UserCheck,
  Package,
  ChevronDown,
  ChevronRight,
  LogOut
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface NavItem {
  name: string;
  href: string;
  icon: React.ComponentType<any>;
  roles?: string[];
  children?: NavItem[];
}

export const Sidebar: React.FC = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [expandedSections, setExpandedSections] = useState<string[]>(['student-management']);

  const navigation: NavItem[] = [
    {
      name: 'Dashboard',
      href: '/dashboard',
      icon: LayoutDashboard
    },
    {
      name: 'Student Management',
      href: '#',
      icon: Users,
      children: [
        { name: 'Students', href: '/students', icon: Users },
        { name: 'IEPs', href: '/ieps', icon: FileText },
        { name: 'Medical Records', href: '/medical', icon: Heart, roles: ['admin', 'therapist', 'teacher'] }
      ]
    },
    {
      name: 'Communication',
      href: '#',
      icon: MessageSquare,
      children: [
        { name: 'Messages', href: '/messages', icon: MessageSquare },
        { name: 'Calendar', href: '/calendar', icon: Calendar }
      ]
    },
    {
      name: 'Learning & Therapy',
      href: '#',
      icon: BookOpen,
      children: [
        { name: 'Learning Modules', href: '/learning', icon: BookOpen },
        { name: 'Therapy Sessions', href: '/therapy', icon: Stethoscope },
        { name: 'Assistive Technology', href: '/assistive-tech', icon: Monitor }
      ]
    },
    {
      name: 'Resources & Support',
      href: '#',
      icon: Heart,
      children: [
        { name: 'Resources', href: '/resources', icon: FileText },
        { name: 'Funding & Grants', href: '/funding', icon: DollarSign },
        { name: 'Volunteers', href: '/volunteers', icon: UserCheck, roles: ['admin', 'teacher'] }
      ]
    },
    {
      name: 'Operations',
      href: '#',
      icon: Building,
      roles: ['admin', 'teacher'],
      children: [
        { name: 'Schools', href: '/schools', icon: Building, roles: ['admin'] },
        { name: 'Transportation', href: '/transportation', icon: Truck, roles: ['admin'] },
        { name: 'Equipment', href: '/equipment', icon: Package, roles: ['admin', 'teacher'] },
        { name: 'Emergency Plans', href: '/emergency', icon: AlertTriangle, roles: ['admin', 'teacher'] }
      ]
    },
    {
      name: 'Professional Development',
      href: '#',
      icon: GraduationCap,
      roles: ['admin', 'teacher', 'therapist'],
      children: [
        { name: 'Training Programs', href: '/training', icon: GraduationCap }
      ]
    },
    {
      name: 'Analytics & Reports',
      href: '#',
      icon: TrendingUp,
      roles: ['admin', 'teacher'],
      children: [
        { name: 'Analytics', href: '/analytics', icon: TrendingUp },
        { name: 'Reports', href: '/reports', icon: FileBarChart }
      ]
    }
  ];

  const toggleSection = (sectionName: string) => {
    setExpandedSections(prev => 
      prev.includes(sectionName) 
        ? prev.filter(s => s !== sectionName)
        : [...prev, sectionName]
    );
  };

  const hasAccess = (item: NavItem) => {
    if (!item.roles) return true;
    return user && item.roles.includes(user.role);
  };

  const isActive = (href: string) => {
    if (href === '#') return false;
    return location.pathname === href;
  };

  const isParentActive = (children: NavItem[]) => {
    return children.some(child => isActive(child.href));
  };

  const renderNavItem = (item: NavItem, level = 0) => {
    if (!hasAccess(item)) return null;

    const Icon = item.icon;
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedSections.includes(item.name);
    const active = isActive(item.href) || (hasChildren && isParentActive(item.children));

    if (hasChildren) {
      return (
        <div key={item.name} className="mb-1">
          <button
            onClick={() => toggleSection(item.name)}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-left transition-all duration-200 group ${
              active 
                ? 'bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 shadow-sm' 
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            <div className="flex items-center gap-3">
              <Icon className={`h-5 w-5 ${active ? 'text-blue-600' : 'text-gray-500 group-hover:text-gray-700'}`} />
              <span className="font-medium text-sm">{item.name}</span>
            </div>
            {isExpanded ? (
              <ChevronDown className="h-4 w-4 text-gray-400" />
            ) : (
              <ChevronRight className="h-4 w-4 text-gray-400" />
            )}
          </button>
          {isExpanded && (
            <div className="ml-4 mt-2 space-y-1 border-l-2 border-gray-100 pl-4">
              {item.children.map(child => renderNavItem(child, level + 1))}
            </div>
          )}
        </div>
      );
    }

    return (
      <Link
        key={item.name}
        to={item.href}
        className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group mb-1 ${
          level > 0 ? 'text-sm' : ''
        } ${
          active 
            ? 'bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 shadow-sm font-medium' 
            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
        }`}
      >
        <Icon className={`h-5 w-5 ${active ? 'text-blue-600' : 'text-gray-500 group-hover:text-gray-700'}`} />
        <span className={level > 0 ? 'text-sm' : 'font-medium text-sm'}>{item.name}</span>
      </Link>
    );
  };

  return (
    <div className="w-72 bg-white border-r border-gray-200 h-screen flex flex-col shadow-sm">
      {/* Logo Section */}
      <div className="p-6 border-b border-gray-100">
        <Link to="/dashboard" className="flex items-center gap-3 group">
          <div className="p-2 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-md group-hover:shadow-lg transition-shadow">
            <GraduationCap className="h-7 w-7 text-white" />
          </div>
          <div>
            <span className="text-xl font-bold text-gray-900">InclusiveEd</span>
            <p className="text-xs text-gray-500">Special Education Platform</p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto p-4">
        <nav className="space-y-2">
          {navigation.map(item => renderNavItem(item))}
        </nav>
      </div>

      {/* Settings */}
      <div className="p-4 border-t border-gray-100">
        <Link
          to="/settings"
          className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group mb-2 ${
            isActive('/settings')
              ? 'bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 shadow-sm font-medium' 
              : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
          }`}
        >
          <Settings className={`h-5 w-5 ${isActive('/settings') ? 'text-blue-600' : 'text-gray-500 group-hover:text-gray-700'}`} />
          <span className="font-medium text-sm">Settings</span>
        </Link>
      </div>

      {/* User Profile Section */}
      <div className="p-4 border-t border-gray-100 bg-gray-50">
        <div className="flex items-center gap-3 mb-3">
          {user?.avatar ? (
            <img
              src={user.avatar}
              alt={`${user?.firstName} ${user?.lastName}`}
              className="h-12 w-12 rounded-xl object-cover shadow-sm"
            />
          ) : (
            <div className="h-12 w-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center shadow-sm">
              <span className="text-blue-600 font-semibold text-lg">
                {user?.firstName[0]}{user?.lastName[0]}
              </span>
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-gray-900 text-sm truncate">
              {user?.firstName} {user?.lastName}
            </p>
            <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200 text-sm"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>
    </div>
  );
};