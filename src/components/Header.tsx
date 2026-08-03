import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search, Volume2 } from 'lucide-react';
import { IMAGES } from '@/lib/constants';

const navLinks = [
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

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header className={`sticky top-0 z-50 bg-white transition-shadow duration-200 ${scrolled ? 'shadow-md' : 'shadow-sm'}`}>
      {/* Top bar */}
      <div className="bg-[#0B4D2B] text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-9">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-500 live-dot" />
              <span className="font-medium">ON AIR</span>
            </span>
            <span className="hidden sm:inline text-white/80">102.5 FM · Karnplay City, Nimba County, Liberia</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/admin" className="hover:text-[#C9A227] transition-colors">Staff Login</Link>
            <span className="hidden sm:inline text-white/60">|</span>
            <Link to="/live" className="hidden sm:inline hover:text-[#C9A227] transition-colors">Listen Live</Link>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-3 shrink-0">
              <img src={IMAGES.logo} alt="Radio Karn" className="w-12 h-12 rounded-lg object-cover" />
              <div className="leading-tight">
                <div className="font-serif text-lg font-bold text-[#0B4D2B]">Radio Karn</div>
                <div className="text-[10px] tracking-widest uppercase text-gray-500">Voice of Peace · 102.5 FM</div>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    location.pathname === link.path
                      ? 'text-[#0B4D2B] bg-green-50'
                      : 'text-gray-600 hover:text-[#0B4D2B] hover:bg-gray-50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <button className="hidden md:flex items-center gap-1.5 px-3 py-2 text-sm text-gray-500 hover:text-[#0B4D2B] transition-colors">
                <Search className="w-4 h-4" />
              </button>
              <Link
                to="/live"
                className="hidden md:flex items-center gap-2 bg-[#0B4D2B] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#0d5c33] transition-colors"
              >
                <Volume2 className="w-4 h-4" />
                Listen Live
              </Link>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 text-gray-600 hover:text-[#0B4D2B]"
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white">
          <nav className="max-w-7xl mx-auto px-4 py-3 grid grid-cols-2 gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2.5 text-sm font-medium rounded-md transition-colors ${
                  location.pathname === link.path
                    ? 'text-[#0B4D2B] bg-green-50'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/live"
              className="col-span-2 mt-2 flex items-center justify-center gap-2 bg-[#0B4D2B] text-white px-4 py-2.5 rounded-lg text-sm font-medium"
            >
              <Volume2 className="w-4 h-4" />
              Listen Live
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
