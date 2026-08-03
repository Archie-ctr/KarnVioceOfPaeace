import { Link, useLocation } from 'react-router-dom';
import { Home, Newspaper, Radio, Mic2, Menu, X } from 'lucide-react';
import { useState } from 'react';

const bottomNav = [
  { icon: Home, label: 'Home', path: '/' },
  { icon: Newspaper, label: 'News', path: '/news' },
  { icon: Radio, label: 'Live', path: '/live' },
  { icon: Mic2, label: 'Podcast', path: '/podcast' },
];

const allLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Departments', path: '/departments' },
  { label: 'News', path: '/news' },
  { label: 'Live Radio', path: '/live' },
  { label: 'Programs', path: '/programs' },
  { label: 'Podcast', path: '/podcast' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Events', path: '/events' },
  { label: 'Advertise', path: '/advertise' },
  { label: 'Donate', path: '/donate' },
  { label: 'Contact', path: '/contact' },
];

export default function MobileNav() {
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      {/* Bottom navigation bar */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 shadow-lg">
        <div className="grid grid-cols-5 h-16">
          {bottomNav.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center justify-center gap-0.5 transition-colors ${
                  isActive ? 'text-[#0B4D2B]' : 'text-gray-400'
                }`}
              >
                <item.icon className={`w-5 h-5 ${isActive ? 'fill-[#0B4D2B]/10' : ''}`} />
                <span className="text-[10px] font-medium">{item.label}</span>
                {isActive && <div className="absolute bottom-0 w-8 h-0.5 bg-[#C9A227] rounded-full" />}
              </Link>
            );
          })}
          <button
            onClick={() => setDrawerOpen(true)}
            className="flex flex-col items-center justify-center gap-0.5 text-gray-400"
          >
            <Menu className="w-5 h-5" />
            <span className="text-[10px] font-medium">More</span>
          </button>
        </div>
      </nav>

      {/* Drawer for all links */}
      {drawerOpen && (
        <>
          <div
            className="lg:hidden fixed inset-0 z-50 bg-black/40"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-2xl shadow-2xl max-h-[70vh] overflow-y-auto">
            <div className="sticky top-0 bg-white flex items-center justify-between px-5 py-4 border-b border-gray-100 rounded-t-2xl">
              <h3 className="font-serif text-lg font-bold text-[#0B4D2B]">Navigation</h3>
              <button onClick={() => setDrawerOpen(false)} className="p-2 text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-1 p-4 pb-8">
              {allLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setDrawerOpen(false)}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === link.path
                      ? 'bg-green-50 text-[#0B4D2B]'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/admin"
                onClick={() => setDrawerOpen(false)}
                className="col-span-2 mt-2 px-4 py-3 rounded-lg text-sm font-medium bg-[#0B4D2B] text-white text-center"
              >
                Staff Login
              </Link>
            </div>
          </div>
        </>
      )}
    </>
  );
}
