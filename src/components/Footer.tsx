import { Link } from 'react-router-dom';
import { Radio, Mail, Phone, MapPin, Facebook, Twitter, Youtube } from 'lucide-react';
import { IMAGES } from '@/lib/constants';

export default function Footer() {
  return (
    <footer className="bg-[#0B4D2B] text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={IMAGES.logo} alt="Radio Karn" className="w-12 h-12 rounded-lg object-cover" />
              <div>
                <div className="font-serif text-lg font-bold">Radio Karn</div>
                <div className="text-[10px] tracking-widest uppercase text-white/60">Voice of Peace · 102.5 FM</div>
              </div>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              Broadcasting from Karnplay City, Nimba County, Liberia since 2005. The trusted voice of peace, information, and community.
            </p>
            <div className="flex items-center gap-3 mt-5">
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C9A227] flex items-center justify-center transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C9A227] flex items-center justify-center transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C9A227] flex items-center justify-center transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#C9A227] mb-4">Explore</h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><Link to="/news" className="hover:text-white transition-colors">News</Link></li>
              <li><Link to="/programs" className="hover:text-white transition-colors">Programs</Link></li>
              <li><Link to="/podcast" className="hover:text-white transition-colors">Podcasts</Link></li>
              <li><Link to="/events" className="hover:text-white transition-colors">Events</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition-colors">Gallery</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#C9A227] mb-4">Get Involved</h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><Link to="/advertise" className="hover:text-white transition-colors">Advertise With Us</Link></li>
              <li><Link to="/donate" className="hover:text-white transition-colors">Donate</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link to="/admin" className="hover:text-white transition-colors">Staff Portal</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#C9A227] mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#C9A227]" />
                <span>Karnplay City, Nimba County, Liberia</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 shrink-0 text-[#C9A227]" />
                <span>+231 77 000 1000</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 shrink-0 text-[#C9A227]" />
                <span>info@radiokarn.lr</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/50">
          <p>© {new Date().getFullYear()} Radio Karn Voice of Peace 102.5 FM. All rights reserved.</p>
          <p>Karnplay City · Nimba County · Republic of Liberia</p>
        </div>
      </div>
    </footer>
  );
}
