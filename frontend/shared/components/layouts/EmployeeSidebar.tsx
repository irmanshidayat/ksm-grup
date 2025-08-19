import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  CheckSquare, 
  Clock, 
  Calendar, 
  FileText, 
  User,
  Bot,
  ChevronLeft,
  Target,
  MessageCircle,
  Award
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

interface EmployeeSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

interface MenuItem {
  name: string;
  href: string;
  icon: React.ComponentType<any>;
  badge?: string;
}

const menuItems: MenuItem[] = [
  { name: 'Dashboard', href: '/employee', icon: LayoutDashboard },
  { name: 'My Tasks', href: '/employee/tasks', icon: CheckSquare },
  { name: 'Time Tracking', href: '/employee/time-tracking', icon: Clock },
  { name: 'Attendance', href: '/employee/attendance', icon: Calendar },
  { name: 'Leave Requests', href: '/employee/leave', icon: FileText },
  { name: 'Goals & KPIs', href: '/employee/goals', icon: Target },
  { name: 'Team Chat', href: '/employee/chat', icon: MessageCircle },
  { name: 'Achievements', href: '/employee/achievements', icon: Award },
  { name: 'AI Assistant', href: '/employee/ai', icon: Bot },
  { name: 'Profile', href: '/employee/profile', icon: User },
];

const EmployeeSidebar: React.FC<EmployeeSidebarProps> = ({ isOpen, onClose }) => {
  const { user } = useAuth();

  const getLinkClasses = (isActive: boolean) => {
    return `flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
      isActive
        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
        : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'
    }`;
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full lg:w-20'
      }`}>
        
        {/* Logo and Brand */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">KSM</span>
              </div>
            </div>
            {(isOpen || window.innerWidth >= 1024) && (
              <div className="ml-3">
                <h1 className="text-lg font-bold text-gray-900">KSM Grup</h1>
                <p className="text-xs text-green-600">Employee Portal</p>
              </div>
            )}
          </div>
          
          {/* Collapse Button (Mobile) */}
          <button
            onClick={onClose}
            className="p-1 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 lg:hidden"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        </div>

        {/* User Info */}
        <div className="px-4 py-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center border-2 border-white shadow-md">
                <span className="text-white font-semibold text-lg">
                  {user?.first_name?.[0]}{user?.last_name?.[0]}
                </span>
              </div>
            </div>
            {(isOpen || window.innerWidth >= 1024) && (
              <div className="ml-3 min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate">
                  {user?.first_name} {user?.last_name}
                </p>
                <p className="text-xs text-gray-600 truncate">
                  {user?.employee_profile?.position || 'Employee'}
                </p>
                <p className="text-xs text-green-600 truncate">
                  {user?.employee_profile?.department || 'General'}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Stats */}
        {(isOpen || window.innerWidth >= 1024) && (
          <div className="px-4 py-3 border-b border-gray-200 bg-gray-50">
            <div className="grid grid-cols-2 gap-2 text-center">
              <div className="bg-white rounded-lg p-2 shadow-sm">
                <p className="text-lg font-bold text-blue-600">8</p>
                <p className="text-xs text-gray-500">Tasks</p>
              </div>
              <div className="bg-white rounded-lg p-2 shadow-sm">
                <p className="text-lg font-bold text-green-600">98%</p>
                <p className="text-xs text-gray-500">Attendance</p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) => getLinkClasses(isActive)}
              title={!isOpen ? item.name : undefined}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {(isOpen || window.innerWidth >= 1024) && (
                <>
                  <span className="ml-3">{item.name}</span>
                  {item.badge && (
                    <span className="ml-auto bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200">
          {(isOpen || window.innerWidth >= 1024) && (
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-3 text-white text-center">
              <p className="text-sm font-medium">Need Help?</p>
              <p className="text-xs opacity-90">Contact IT Support</p>
              <button className="mt-2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white text-xs py-1 px-3 rounded-full transition-colors">
                Get Support
              </button>
            </div>
          )}
          <div className="text-xs text-gray-500 text-center mt-2">
            {(isOpen || window.innerWidth >= 1024) ? (
              <>
                <p>KSM Grup v1.0.0</p>
                <p>© 2024 All rights reserved</p>
              </>
            ) : (
              <p>v1.0</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default EmployeeSidebar;
