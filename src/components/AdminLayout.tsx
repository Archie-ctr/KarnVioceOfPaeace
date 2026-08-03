import { useState } from 'react';
import { Link, useLocation, Navigate } from 'react-router-dom';
import { useAuth } from '@/lib/auth';
import {
  LayoutDashboard, Newspaper, Calendar, Radio, Mic2, Megaphone,
  Users, DollarSign, Package, CalendarDays, FileBarChart,
  Settings, LogOut, Building2, Menu, X, UserCog
} from 'lucide-react';
import { IMAGES, ROLES, isAdminRole } from '@/lib/constants';

const menu = [
  { label: 'Dashboard', path: '/admin', icon: LayoutDashboard },
  { label: 'News', path: '/admin/news', icon: Newspaper },
  { label: 'Programs', path: '/admin/programs', icon: Calendar },
  { label: 'Live Broadcast', path: '/admin/broadcast', icon: Radio },
  { label: 'Podcasts', path: '/admin/podcasts', icon: Mic2 },
  { label: 'Departments', path: '/admin/departments', icon: Building2 },
  { label: 'Advertisements', path: '/admin/ads', icon: Megaphone },
  { label: 'Human Resources', path: '/admin/hr', icon: Users },
  { label: 'Finance', path: '/admin/finance', icon: DollarSign },
  { label: 'Inventory', path: '/admin/inventory', icon: Package },
  { label: 'Events', path: '/admin/events', icon: CalendarDays },
  { label: 'Reports', path: '/admin/reports', icon: FileBarChart },
  { label: 'User Management', path: '/admin/users', icon: UserCog, adminOnly: true },
  { label: 'Settings', path: '/admin/settings', icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const { profile, loading, signOut } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F9FA]">
        <div className="text-gray-400 text-sm">Loading...</div>
      </div>
    );
  }

  if (!profile) {
    return <Navigate to="/login" replace />;
  }

  const roleLabel = ROLES.find((r) => r.id === profile.role)?.label || profile.role;
  const visibleMenu = menu.filter((item) => !item.adminOnly || isAdminRole(profile.role));

  const handleSignOut = async () => {
    await signOut();
    window.location.href = '/login';
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex">
      {/* Sidebar */}
      <aside className={`fixed lg:sticky top-0 left-0 z-40 w-64 h-screen bg-white border-r border-gray-200 flex flex-col transition-transform duration-200 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="h-16 flex items-center gap-3 px-5 border-b border-gray-100 shrink-0">
          <img src={IMAGES.logo} alt="Radio Karn" className="w-9 h-9 rounded-lg object-cover" />
          <div className="leading-tight">
            <div className="font-serif text-sm font-bold text-[#0B4D2B]">Radio Karn</div>
            <div className="text-[9px] tracking-widest uppercase text-gray-400">Management</div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-0.5">
          {visibleMenu.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`admin-sidebar-item ${isActive ? 'active' : 'text-gray-600'}`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-gray-100 shrink-0 space-y-0.5">
          <Link to="/" className="admin-sidebar-item text-gray-500">
            <LogOut className="w-4 h-4" />
            Back to Website
          </Link>
          <button onClick={handleSignOut} className="admin-sidebar-item text-red-500 w-full">
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-6 sticky top-0 z-20">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 text-gray-600"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <div className="hidden lg:block">
            <h2 className="font-serif text-lg font-bold text-gray-800">Broadcasting Management System</h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <div className="text-sm font-medium text-gray-800">{profile.full_name}</div>
              <div className="text-xs text-gray-400">{roleLabel}</div>
            </div>
            <div className="w-9 h-9 rounded-full bg-[#0B4D2B] text-white flex items-center justify-center text-sm font-medium">
              {profile.full_name.split(' ').map(n => n[0]).join('').slice(0,2)}
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-6 overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}
