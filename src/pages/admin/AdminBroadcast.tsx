import PageHeader from '@/components/admin/PageHeader';
import { useSchedule } from '@/lib/hooks';
import { Radio, SkipForward, Mic, Signal } from 'lucide-react';

const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const today = days[new Date().getDay()];

export default function AdminBroadcast() {
  const { items: schedule } = useSchedule();
  const todays = schedule.filter((s) => s.day_of_week === today).sort((a, b) => a.start_time.localeCompare(b.end_time));
  const now = new Date().toTimeString().slice(0,5);
  const current = todays.find((s) => s.start_time <= now && s.end_time >= now);
  const nextIndex = todays.findIndex((s) => s.start_time > now);
  const next = nextIndex >= 0 ? todays[nextIndex] : null;

  return (
    <div>
      <PageHeader title="Live Broadcast" subtitle="Monitor and manage the current broadcast" />

      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        <div className="card p-6 bg-gradient-to-br from-[#0B4D2B] to-[#083d22] text-white">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 live-dot" />
            <span className="text-xs font-semibold uppercase tracking-widest text-[#C9A227]">On Air Now</span>
          </div>
          <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center mb-4">
            <Radio className="w-7 h-7 text-[#C9A227]" />
          </div>
          <h2 className="font-serif text-2xl font-bold mb-1">{current?.program_title || 'No Active Program'}</h2>
          <p className="text-white/60 text-sm">{current ? `with ${current.presenter_name}` : 'Off-air period'}</p>
          {current && (
            <div className="flex items-center gap-2 mt-4 text-sm text-white/70">
              <Signal className="w-4 h-4 text-[#C9A227]" />
              <span>{current.start_time.slice(0,5)} - {current.end_time.slice(0,5)}</span>
            </div>
          )}
        </div>

        <div className="card p-6">
          <div className="flex items-center gap-2 mb-4">
            <SkipForward className="w-4 h-4 text-gray-400" />
            <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">Up Next</span>
          </div>
          <div className="w-14 h-14 rounded-xl bg-gray-50 flex items-center justify-center mb-4">
            <Mic className="w-7 h-7 text-gray-400" />
          </div>
          <h2 className="font-serif text-xl font-bold text-gray-900 mb-1">{next?.program_title || 'End of Schedule'}</h2>
          <p className="text-gray-500 text-sm">{next ? `with ${next.presenter_name}` : 'No more programs today'}</p>
          {next && <p className="text-xs text-gray-400 mt-3">Starts at {next.start_time.slice(0,5)}</p>}
        </div>

        <div className="card p-6">
          <h3 className="font-serif text-lg font-bold text-gray-900 mb-4">Stream Status</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Stream URL</span>
              <span className="text-sm font-medium text-green-600">Active</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Bitrate</span>
              <span className="text-sm font-medium text-gray-700">128 kbps</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Listeners</span>
              <span className="text-sm font-medium text-gray-700">1,247</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Uptime</span>
              <span className="text-sm font-medium text-gray-700">99.8%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="card p-6">
        <h3 className="font-serif text-lg font-bold text-gray-900 mb-4">Today's Full Schedule</h3>
        <div className="space-y-1">
          {todays.length > 0 ? todays.map((s) => {
            const isCurrent = s.start_time <= now && s.end_time >= now;
            const isPast = s.end_time < now;
            return (
              <div key={s.id} className={`flex items-center gap-4 p-3 rounded-lg ${isCurrent ? 'bg-green-50' : ''}`}>
                <div className="text-right shrink-0 w-20">
                  <div className={`text-sm font-semibold ${isCurrent ? 'text-[#0B4D2B]' : isPast ? 'text-gray-300' : 'text-gray-700'}`}>{s.start_time.slice(0,5)}</div>
                  <div className="text-xs text-gray-400">{s.end_time.slice(0,5)}</div>
                </div>
                <div className={`w-1 h-8 rounded-full ${isCurrent ? 'bg-[#C9A227]' : 'bg-gray-200'}`} />
                <div className="flex-1">
                  <div className={`font-medium ${isPast ? 'text-gray-400' : 'text-gray-900'}`}>{s.program_title}</div>
                  <div className="text-xs text-gray-400">{s.presenter_name}</div>
                </div>
                {isCurrent && <span className="badge-red">On Air</span>}
                {isPast && <span className="text-xs text-gray-300">Completed</span>}
              </div>
            );
          }) : <p className="text-sm text-gray-400 py-4">No programs scheduled today.</p>}
        </div>
      </div>
    </div>
  );
}
