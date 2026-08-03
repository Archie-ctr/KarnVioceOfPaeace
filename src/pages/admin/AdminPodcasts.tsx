import { useState } from 'react';
import PageHeader from '@/components/admin/PageHeader';
import { usePodcasts } from '@/lib/hooks';
import { supabase } from '@/lib/supabase';
import { Plus, Trash2, X, Headphones, Download, Video } from 'lucide-react';

export default function AdminPodcasts() {
  const { items, loading } = usePodcasts();
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', category: 'Education', presenter_name: '', episode_number: 1, season_number: 1, video_url: '' });

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    await supabase.from('podcasts').insert({ ...form, status: 'published', downloads: 0 });
    setShowModal(false);
    window.location.reload();
  };

  const del = async (id: string) => {
    if (!confirm('Delete this podcast?')) return;
    await supabase.from('podcasts').delete().eq('id', id);
    window.location.reload();
  };

  return (
    <div>
      <PageHeader title="Podcast Management" subtitle="Manage podcast episodes and audio library" action={
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 bg-[#0B4D2B] text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-[#0d5c33] transition-colors">
          <Plus className="w-4 h-4" /> New Episode
        </button>
      } />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {loading ? [...Array(6)].map((_, i) => <div key={i} className="card p-6 h-56 animate-pulse bg-gray-50" />) :
         items.map((pod) => (
          <div key={pod.id} className="card p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-11 h-11 rounded-lg bg-[#0B4D2B] flex items-center justify-center">
                <Headphones className="w-5 h-5 text-[#C9A227]" />
              </div>
              <div className="flex gap-1">
                {pod.video_url && <span className="badge-gold flex items-center gap-1"><Video className="w-3 h-3" /> Video</span>}
                <button onClick={() => del(pod.id)} className="p-1.5 text-gray-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
            <div className="text-xs text-gray-400 mb-1">Episode {pod.episode_number} · Season {pod.season_number}</div>
            <h3 className="font-serif text-lg font-bold text-gray-900 mb-1">{pod.title}</h3>
            <p className="text-sm text-gray-500 line-clamp-2 mb-3">{pod.description}</p>
            <div className="flex items-center justify-between text-xs text-gray-400 pt-3 border-t border-gray-50">
              <span className="badge-green">{pod.category}</span>
              <span className="flex items-center gap-1"><Download className="w-3 h-3" />{pod.downloads}</span>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="font-serif text-xl font-bold text-gray-900">New Podcast Episode</h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={add} className="p-6 space-y-4">
              <input type="text" required placeholder="Episode Title" value={form.title} onChange={(e) => setForm({...form, title: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
              <textarea rows={3} required placeholder="Description" value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
              <div className="grid grid-cols-2 gap-4">
                <select value={form.category} onChange={(e) => setForm({...form, category: e.target.value})} className="px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm">
                  {['Education','Health','Sports','Community','Business','Agriculture','Entertainment'].map(c => <option key={c}>{c}</option>)}
                </select>
                <input type="text" placeholder="Presenter" value={form.presenter_name} onChange={(e) => setForm({...form, presenter_name: e.target.value})} className="px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-600 mb-1.5 block">Episode #</label>
                  <input type="number" value={form.episode_number} onChange={(e) => setForm({...form, episode_number: Number(e.target.value)})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
                </div>
                <div>
                  <label className="text-sm text-gray-600 mb-1.5 block">Season #</label>
                  <input type="number" value={form.season_number} onChange={(e) => setForm({...form, season_number: Number(e.target.value)})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block flex items-center gap-1.5"><Video className="w-4 h-4 text-gray-400" /> Video URL (optional)</label>
                <input type="url" placeholder="https://...mp4" value={form.video_url} onChange={(e) => setForm({...form, video_url: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
              </div>
              <button type="submit" className="w-full bg-[#0B4D2B] text-white py-2.5 rounded-lg font-medium hover:bg-[#0d5c33] transition-colors">Create Episode</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
