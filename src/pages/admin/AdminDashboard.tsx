import StatCard from '@/components/admin/StatCard';
import PageHeader from '@/components/admin/PageHeader';
import { useNews, usePrograms, useEmployees, useAdvertisements, useDonations, useEvents, useSchedule } from '@/lib/hooks';
import { Radio, Newspaper, Users, Megaphone, DollarSign, Eye, Calendar, TrendingUp } from 'lucide-react';

const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const today = days[new Date().getDay()];

export default function AdminDashboard() {
  const { items: news } = useNews();
  const { items: programs } = usePrograms();
  const { items: employees } = useEmployees();
  const { items: ads } = useAdvertisements();
  const { items: donations } = useDonations();
  const { items: events } = useEvents();
  const { items: schedule } = useSchedule();

  const publishedNews = news.filter((n) => n.status === 'published');
  const activeStaff = employees.filter((e) => e.status === 'active');
  const activeAds = ads.filter((a) => a.status === 'active');
  const totalRevenue = (ads.reduce((sum, a) => sum + (a.amount || 0), 0)) + (donations.reduce((sum, d) => sum + d.amount, 0));
  const todaysSchedule = schedule.filter((s) => s.day_of_week === today).sort((a, b) => a.start_time.localeCompare(b.start_time));
  const upcomingEvents = events.filter((e) => e.status === 'upcoming').slice(0, 4);

  return (
    <div>
      <PageHeader title="Dashboard" subtitle="Overview of station operations" />

      {/* Broadcast Status */}
      <div className="card p-6 mb-6 bg-gradient-to-r from-[#0B4D2B] to-[#083d22] text-white">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center">
              <Radio className="w-7 h-7 text-[#C9A227]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 live-dot" />
                <span className="text-xs font-semibold uppercase tracking-widest text-[#C9A227]">On Air</span>
              </div>
              <h2 className="font-serif text-xl font-bold mt-1">Karn Morning News</h2>
              <p className="text-sm text-white/60">with James Kollie · 102.5 FM</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-white/60">Next Program</div>
            <div className="font-medium">Good Morning Nimba</div>
            <div className="text-xs text-white/40">08:00 AM</div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="News Published" value={publishedNews.length} icon={Newspaper} trend={{ value: '+12%', up: true }} />
        <StatCard label="Active Staff" value={activeStaff.length} icon={Users} color="gold" />
        <StatCard label="Active Ads" value={activeAds.length} icon={Megaphone} color="blue" />
        <StatCard label="Total Revenue" value={`$${totalRevenue.toLocaleString()}`} icon={DollarSign} trend={{ value: '+8%', up: true }} />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Programs" value={programs.length} icon={Calendar} />
        <StatCard label="Monthly Listeners" value="52.4K" icon={Eye} color="gold" trend={{ value: '+15%', up: true }} />
        <StatCard label="Upcoming Events" value={upcomingEvents.length} icon={Calendar} color="blue" />
        <StatCard label="Donations" value={`$${donations.reduce((s,d) => s+d.amount, 0).toLocaleString()}`} icon={TrendingUp} color="green" trend={{ value: '+23%', up: true }} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Today's Schedule */}
        <div className="lg:col-span-2 card p-6">
          <h3 className="font-serif text-lg font-bold text-gray-900 mb-4">Today's Programs</h3>
          <div className="space-y-2">
            {todaysSchedule.length > 0 ? todaysSchedule.map((s) => (
              <div key={s.id} className="flex items-center gap-4 py-2.5 border-b border-gray-50 last:border-0">
                <div className="text-right shrink-0 w-20">
                  <div className="text-sm font-semibold text-[#0B4D2B]">{s.start_time.slice(0,5)}</div>
                  <div className="text-xs text-gray-400">{s.end_time.slice(0,5)}</div>
                </div>
                <div className="w-1 h-8 bg-[#C9A227] rounded-full" />
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-gray-900 text-sm">{s.program_title}</div>
                  <div className="text-xs text-gray-400">{s.presenter_name}</div>
                </div>
              </div>
            )) : <p className="text-sm text-gray-400 py-4">No programs scheduled today.</p>}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card p-6">
          <h3 className="font-serif text-lg font-bold text-gray-900 mb-4">Upcoming Events</h3>
          <div className="space-y-3">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="flex items-start gap-3 pb-3 border-b border-gray-50 last:border-0">
                <div className="w-10 h-10 rounded-lg bg-green-50 flex flex-col items-center justify-center shrink-0">
                  <span className="text-[9px] font-bold text-[#0B4D2B] uppercase">{new Date(event.event_date).toLocaleDateString('en-US',{month:'short'})}</span>
                  <span className="text-sm font-bold text-[#0B4D2B] leading-none">{new Date(event.event_date).getDate()}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-900 truncate">{event.title}</div>
                  <div className="text-xs text-gray-400">{event.registered_count} registered</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Listener Chart Placeholder */}
      <div className="card p-6 mt-6">
        <h3 className="font-serif text-lg font-bold text-gray-900 mb-4">Weekly Listener Trend</h3>
        <div className="flex items-end justify-between gap-2 h-40">
          {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((day, i) => {
            const heights = [65, 72, 68, 80, 85, 92, 78];
            return (
              <div key={day} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full bg-green-50 rounded-t-lg relative flex items-end" style={{ height: '100%' }}>
                  <div
                    className="w-full bg-[#0B4D2B] rounded-t-lg transition-all"
                    style={{ height: `${heights[i]}%` }}
                  />
                </div>
                <span className="text-xs text-gray-400">{day}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
