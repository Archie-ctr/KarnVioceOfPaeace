import { useState } from 'react';
import PageHeader from '@/components/admin/PageHeader';
import { useEvents } from '@/lib/hooks';
import { supabase } from '@/lib/supabase';
import { Plus, Trash2, X, CalendarDays, Users } from 'lucide-react';

export default function AdminEvents() {
  const { items, loading } = useEvents();
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', event_date: '', event_time: '09:00', location: '', category: 'Community', is_free: true, ticket_price: 0, max_attendees: 100 });

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    await supabase.from('events').insert({ ...form, registered_count: 0, status: 'upcoming' });
    setShowModal(false);
    window.location.reload();
  };

  const del = async (id: string) => {
    if (!confirm('Delete this event?')) return;
    await supabase.from('events').delete().eq('id', id);
    window.location.reload();
  };

  return (
    <div>
      <PageHeader title="Event Management" subtitle="Create and manage station events" action={
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 bg-[#0B4D2B] text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-[#0d5c33] transition-colors">
          <Plus className="w-4 h-4" /> New Event
        </button>
      } />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {loading ? [...Array(4)].map((_, i) => <div key={i} className="card p-6 h-48 animate-pulse bg-gray-50" />) :
         items.map((event) => (
          <div key={event.id} className="card p-6">
            <div className="flex items-start justify-between mb-3">
              <div className="w-12 h-12 rounded-xl bg-[#0B4D2B] flex flex-col items-center justify-center text-white shrink-0">
                <span className="text-[10px] font-medium uppercase">{new Date(event.event_date).toLocaleDateString('en-US',{month:'short'})}</span>
                <span className="text-lg font-bold leading-none">{new Date(event.event_date).getDate()}</span>
              </div>
              <button onClick={() => del(event.id)} className="p-1.5 text-gray-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
            </div>
            <div className="badge-green mb-2">{event.category}</div>
            <h3 className="font-serif text-lg font-bold text-gray-900 mb-1">{event.title}</h3>
            <p className="text-sm text-gray-500 line-clamp-2 mb-3">{event.description}</p>
            <div className="flex items-center justify-between text-xs text-gray-400 pt-3 border-t border-gray-50">
              <span className="flex items-center gap-1"><CalendarDays className="w-3 h-3" />{event.location}</span>
              <span className="flex items-center gap-1"><Users className="w-3 h-3" />{event.registered_count}/{event.max_attendees}</span>
            </div>
          </div>
         ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="font-serif text-xl font-bold text-gray-900">New Event</h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={add} className="p-6 space-y-4">
              <input type="text" required placeholder="Event Title" value={form.title} onChange={(e) => setForm({...form, title: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
              <textarea rows={3} required placeholder="Description" value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
              <div className="grid grid-cols-2 gap-4">
                <input type="date" required value={form.event_date} onChange={(e) => setForm({...form, event_date: e.target.value})} className="px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
                <input type="time" value={form.event_time} onChange={(e) => setForm({...form, event_time: e.target.value})} className="px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
              </div>
              <input type="text" required placeholder="Location" value={form.location} onChange={(e) => setForm({...form, location: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
              <select value={form.category} onChange={(e) => setForm({...form, category: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm">
                {['Community','Celebration','Health','Sports','Agriculture','Business','Culture','Education'].map(c => <option key={c}>{c}</option>)}
              </select>
              <div className="grid grid-cols-2 gap-4">
                <label className="flex items-center gap-2 text-sm text-gray-600"><input type="checkbox" checked={form.is_free} onChange={(e) => setForm({...form, is_free: e.target.checked})} className="accent-[#0B4D2B]" /> Free Event</label>
                <input type="number" placeholder="Max Attendees" value={form.max_attendees} onChange={(e) => setForm({...form, max_attendees: Number(e.target.value)})} className="px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
              </div>
              {!form.is_free && <input type="number" placeholder="Ticket Price" value={form.ticket_price} onChange={(e) => setForm({...form, ticket_price: Number(e.target.value)})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />}
              <button type="submit" className="w-full bg-[#0B4D2B] text-white py-2.5 rounded-lg font-medium hover:bg-[#0d5c33] transition-colors">Create Event</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
