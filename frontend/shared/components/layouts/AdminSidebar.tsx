import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  DollarSign, 
  FolderKanban, 
  UserCheck, 
  Bot, 
  Settings,
  ChevronLeft,
  Building,
  FileText,
  Calendar,
  BarChart3,
  Shield
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

interface AdminSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

interface MenuItem {
  name: string;
  href: string;
  icon: React.ComponentType<any>;
  requiredLevel: number;
  badge?: string;
}

const menuItems: MenuItem[] = [
  { name: 'Dashboard', href: '/admin', icon: LayoutDashboard, requiredLevel: 50 },
  { name: 'User Management', href: '/admin/users', icon: Users, requiredLevel: 80 },
  { name: 'Role Management', href: '/admin/roles', icon: Shield, requiredLevel: 80 },
  { name: 'Organizations', href: '/admin/organizations', icon: Building, requiredLevel: 100 },
  { name: 'Financial', href: '/admin/financial', icon: DollarSign, requiredLevel: 50 },
  { name: 'Projects', href: '/admin/projects', icon: FolderKanban, requiredLevel: 50 },
  { name: 'HR Management', href: '/admin/hr', icon: UserCheck, requiredLevel: 50 },
  { name: 'Attendance', href: '/admin/attendance', icon: Calendar, requiredLevel: 50 },
  { name: 'Reports', href: '/admin/reports', icon: FileText, requiredLevel: 50 },
  { name: 'Analytics', href: '/admin/analytics', icon: BarChart3, requiredLevel: 50 },
  { name: 'AI Assistant', href: '/admin/ai', icon: Bot, requiredLevel: 0 },
  { name: 'Settings', href: '/admin/settings', icon: Settings, requiredLevel: 80 },
];

const AdminSidebar: React.FC<AdminSidebarProps> = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  
  const filteredMenuItems = menuItems.filter(item => 
    user && user.role_level >= item.requiredLevel
  );

  const getLinkClasses = (isActive: boolean) => {
    return `flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
      isActive
        ? 'bg-blue-600 text-white shadow-lg'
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
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">KSM</span>
              </div>
            </div>
            {(isOpen || window.innerWidth >= 1024) && (
              <div className="ml-3">
                <h1 className="text-lg font-bold text-gray-900">KSM Grup</h1>
                <p className="text-xs text-gray-500">Admin Portal</p>
              </div>
            )}
          </div>
          
          {/* Collapse Button (Desktop) */}
          <button
            onClick={onClose}
            className="p-1 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 lg:hidden"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        </div>

        {/* User Info */}
        <div className="px-4 py-4 border-b border-gray-200">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold text-sm">
                  {user?.first_name?.[0]}{user?.last_name?.[0]}
                </span>
              </div>
            </div>
            {(isOpen || window.innerWidth >= 1024) && (
              <div className="ml-3 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {user?.first_name} {user?.last_name}
                </p>
                <p className="text-xs text-gray-500 truncate">
                  {user?.role?.name || 'Admin'}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
          {filteredMenuItems.map((item) => (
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
          <div className="text-xs text-gray-500 text-center">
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

export default AdminSidebar;
