import { useState } from 'react';
import PageHeader from '@/components/admin/PageHeader';
import { usePrograms, useSchedule } from '@/lib/hooks';
import { supabase } from '@/lib/supabase';
import { Plus, Trash2, X, Clock, User } from 'lucide-react';

const days = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];

export default function AdminPrograms() {
  const { items: programs } = usePrograms();
  const { items: schedule, loading } = useSchedule();
  const [activeDay, setActiveDay] = useState('Monday');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ program_title: '', day_of_week: 'Monday', start_time: '08:00', end_time: '09:00', presenter_name: '' });

  const daySchedule = schedule.filter((s) => s.day_of_week === activeDay).sort((a, b) => a.start_time.localeCompare(b.start_time));

  const addSlot = async (e: React.FormEvent) => {
    e.preventDefault();
    await supabase.from('program_schedule').insert({ ...form, is_recurring: true });
    setShowModal(false);
    window.location.reload();
  };

  const del = async (id: string) => {
    if (!confirm('Remove this schedule slot?')) return;
    await supabase.from('program_schedule').delete().eq('id', id);
    window.location.reload();
  };

  return (
    <div>
      <PageHeader title="Program Scheduling" subtitle="Manage daily and weekly broadcast schedule" action={
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 bg-[#0B4D2B] text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-[#0d5c33] transition-colors">
          <Plus className="w-4 h-4" /> Add Slot
        </button>
      } />

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
            {days.map((day) => (
              <button key={day} onClick={() => setActiveDay(day)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${activeDay === day ? 'bg-[#0B4D2B] text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
                {day}
              </button>
            ))}
          </div>
          <div className="card divide-y divide-gray-50">
            {loading ? <p className="p-6 text-gray-400 text-sm">Loading...</p> :
             daySchedule.length === 0 ? <p className="p-6 text-gray-400 text-sm">No programs scheduled for {activeDay}.</p> :
             daySchedule.map((s) => (
              <div key={s.id} className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors">
                <div className="text-right shrink-0 w-24">
                  <div className="text-sm font-semibold text-[#0B4D2B]">{s.start_time.slice(0,5)}</div>
                  <div className="text-xs text-gray-400">{s.end_time.slice(0,5)}</div>
                </div>
                <div className="w-1 h-10 bg-[#C9A227] rounded-full" />
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-gray-900">{s.program_title}</div>
                  <div className="text-xs text-gray-400 flex items-center gap-1"><User className="w-3 h-3" />{s.presenter_name}</div>
                </div>
                <button onClick={() => del(s.id)} className="p-1.5 text-gray-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-6">
          <h3 className="font-serif text-lg font-bold text-gray-900 mb-4">All Programs</h3>
          <div className="space-y-2">
            {programs.map((p) => (
              <div key={p.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div>
                  <div className="text-sm font-medium text-gray-900">{p.title}</div>
                  <div className="text-xs text-gray-400">{p.category} · {p.duration_minutes}min</div>
                </div>
                {p.is_live && <span className="badge-red">Live</span>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="font-serif text-xl font-bold text-gray-900">Add Schedule Slot</h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={addSlot} className="p-6 space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Program</label>
                <select required value={form.program_title} onChange={(e) => setForm({...form, program_title: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm">
                  <option value="">Select a program</option>
                  {programs.map((p) => <option key={p.id} value={p.title}>{p.title}</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Day</label>
                <select value={form.day_of_week} onChange={(e) => setForm({...form, day_of_week: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm">
                  {days.map((d) => <option key={d}>{d}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">Start Time</label>
                  <input type="time" required value={form.start_time} onChange={(e) => setForm({...form, start_time: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">End Time</label>
                  <input type="time" required value={form.end_time} onChange={(e) => setForm({...form, end_time: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Presenter</label>
                <input type="text" value={form.presenter_name} onChange={(e) => setForm({...form, presenter_name: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
              </div>
              <button type="submit" className="w-full bg-[#0B4D2B] text-white py-2.5 rounded-lg font-medium hover:bg-[#0d5c33] transition-colors">Add to Schedule</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
