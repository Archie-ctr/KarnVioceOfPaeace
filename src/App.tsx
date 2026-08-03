import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '@/lib/auth';
import PublicLayout from '@/components/PublicLayout';
import AdminLayout from '@/components/AdminLayout';

import Home from '@/pages/public/Home';
import About from '@/pages/public/About';
import Departments from '@/pages/public/Departments';
import News from '@/pages/public/News';
import NewsArticle from '@/pages/public/NewsArticle';
import LiveRadio from '@/pages/public/LiveRadio';
import Programs from '@/pages/public/Programs';
import Podcast from '@/pages/public/Podcast';
import Gallery from '@/pages/public/Gallery';
import Events from '@/pages/public/Events';
import Advertise from '@/pages/public/Advertise';
import Donate from '@/pages/public/Donate';
import Contact from '@/pages/public/Contact';

import Login from '@/pages/admin/Login';
import AdminDashboard from '@/pages/admin/AdminDashboard';
import AdminNews from '@/pages/admin/AdminNews';
import AdminPrograms from '@/pages/admin/AdminPrograms';
import AdminBroadcast from '@/pages/admin/AdminBroadcast';
import AdminPodcasts from '@/pages/admin/AdminPodcasts';
import AdminDepartments from '@/pages/admin/AdminDepartments';
import AdminAds from '@/pages/admin/AdminAds';
import AdminHR from '@/pages/admin/AdminHR';
import AdminFinance from '@/pages/admin/AdminFinance';
import AdminInventory from '@/pages/admin/AdminInventory';
import AdminEvents from '@/pages/admin/AdminEvents';
import AdminReports from '@/pages/admin/AdminReports';
import AdminSettings from '@/pages/admin/AdminSettings';
import AdminUsers from '@/pages/admin/AdminUsers';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public website */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/departments" element={<Departments />} />
            <Route path="/news" element={<News />} />
            <Route path="/news/:slug" element={<NewsArticle />} />
            <Route path="/live" element={<LiveRadio />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/podcast" element={<Podcast />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/events" element={<Events />} />
            <Route path="/advertise" element={<Advertise />} />
            <Route path="/donate" element={<Donate />} />
            <Route path="/contact" element={<Contact />} />
          </Route>

          {/* Login */}
          <Route path="/login" element={<Login />} />

          {/* Admin management system */}
          <Route path="/admin" element={<AdminLayout><AdminDashboard /></AdminLayout>} />
          <Route path="/admin/news" element={<AdminLayout><AdminNews /></AdminLayout>} />
          <Route path="/admin/programs" element={<AdminLayout><AdminPrograms /></AdminLayout>} />
          <Route path="/admin/broadcast" element={<AdminLayout><AdminBroadcast /></AdminLayout>} />
          <Route path="/admin/podcasts" element={<AdminLayout><AdminPodcasts /></AdminLayout>} />
          <Route path="/admin/departments" element={<AdminLayout><AdminDepartments /></AdminLayout>} />
          <Route path="/admin/ads" element={<AdminLayout><AdminAds /></AdminLayout>} />
          <Route path="/admin/hr" element={<AdminLayout><AdminHR /></AdminLayout>} />
          <Route path="/admin/finance" element={<AdminLayout><AdminFinance /></AdminLayout>} />
          <Route path="/admin/inventory" element={<AdminLayout><AdminInventory /></AdminLayout>} />
          <Route path="/admin/events" element={<AdminLayout><AdminEvents /></AdminLayout>} />
          <Route path="/admin/reports" element={<AdminLayout><AdminReports /></AdminLayout>} />
          <Route path="/admin/users" element={<AdminLayout><AdminUsers /></AdminLayout>} />
          <Route path="/admin/settings" element={<AdminLayout><AdminSettings /></AdminLayout>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
