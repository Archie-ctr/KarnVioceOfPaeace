import { useState } from 'react';
import PageHeader from '@/components/admin/PageHeader';
import { useAdvertisements } from '@/lib/hooks';
import { supabase } from '@/lib/supabase';
import { Plus, Trash2, X, Megaphone, DollarSign } from 'lucide-react';

export default function AdminAds() {
  const { items, loading } = useAdvertisements();
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ client_name: '', campaign_name: '', type: 'Radio Spot', start_date: '', end_date: '', amount: 0, contact_name: '', contact_phone: '' });

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    await supabase.from('advertisements').insert({ ...form, status: 'active' });
    setShowModal(false);
    window.location.reload();
  };

  const del = async (id: string) => {
    if (!confirm('Delete this campaign?')) return;
    await supabase.from('advertisements').delete().eq('id', id);
    window.location.reload();
  };

  const totalRevenue = items.reduce((s, a) => s + (a.amount || 0), 0);
  const active = items.filter((a) => a.status === 'active').length;

  return (
    <div>
      <PageHeader title="Advertisement Management" subtitle="Manage ad campaigns and clients" action={
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 bg-[#0B4D2B] text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-[#0d5c33] transition-colors">
          <Plus className="w-4 h-4" /> New Campaign
        </button>
      } />

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <div className="stat-card">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg bg-green-50 flex items-center justify-center"><Megaphone className="w-5 h-5 text-[#0B4D2B]" /></div>
            <div><div className="text-sm text-gray-500">Active Campaigns</div><div className="font-serif text-2xl font-bold text-gray-900">{active}</div></div>
          </div>
        </div>
        <div className="stat-card">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg bg-yellow-50 flex items-center justify-center"><DollarSign className="w-5 h-5 text-[#C9A227]" /></div>
            <div><div className="text-sm text-gray-500">Total Revenue</div><div className="font-serif text-2xl font-bold text-gray-900">${totalRevenue.toLocaleString()}</div></div>
          </div>
        </div>
        <div className="stat-card">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg bg-blue-50 flex items-center justify-center"><Megaphone className="w-5 h-5 text-blue-600" /></div>
            <div><div className="text-sm text-gray-500">Total Campaigns</div><div className="font-serif text-2xl font-bold text-gray-900">{items.length}</div></div>
          </div>
        </div>
      </div>

      <div className="card table-wrapper overflow-hidden">
        <table className="data-table">
          <thead>
            <tr>
              <th className="px-6 pt-4">Client</th>
              <th>Campaign</th>
              <th>Type</th>
              <th>Duration</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? <tr><td colSpan={7} className="px-6 py-8 text-center text-gray-400">Loading...</td></tr> :
             items.map((ad) => (
              <tr key={ad.id}>
                <td className="px-6 font-medium text-gray-900">{ad.client_name}</td>
                <td className="text-gray-600">{ad.campaign_name}</td>
                <td><span className="badge-gray">{ad.type}</span></td>
                <td className="text-gray-500 text-xs">{ad.start_date} → {ad.end_date}</td>
                <td className="font-medium text-gray-900">${(ad.amount || 0).toLocaleString()}</td>
                <td><span className={ad.status === 'active' ? 'badge-green' : ad.status === 'pending' ? 'badge-gold' : 'badge-gray'}>{ad.status}</span></td>
                <td><button onClick={() => del(ad.id)} className="p-1.5 text-gray-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="font-serif text-xl font-bold text-gray-900">New Campaign</h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={add} className="p-6 space-y-4">
              <input type="text" required placeholder="Client Name" value={form.client_name} onChange={(e) => setForm({...form, client_name: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
              <input type="text" required placeholder="Campaign Name" value={form.campaign_name} onChange={(e) => setForm({...form, campaign_name: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
              <select value={form.type} onChange={(e) => setForm({...form, type: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm">
                <option>Radio Spot</option><option>Sponsored Program</option><option>Live Read</option><option>Package Deal</option>
              </select>
              <div className="grid grid-cols-2 gap-4">
                <input type="date" required value={form.start_date} onChange={(e) => setForm({...form, start_date: e.target.value})} className="px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
                <input type="date" required value={form.end_date} onChange={(e) => setForm({...form, end_date: e.target.value})} className="px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
              </div>
              <input type="number" required placeholder="Amount (USD)" value={form.amount} onChange={(e) => setForm({...form, amount: Number(e.target.value)})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="Contact Name" value={form.contact_name} onChange={(e) => setForm({...form, contact_name: e.target.value})} className="px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
                <input type="tel" placeholder="Contact Phone" value={form.contact_phone} onChange={(e) => setForm({...form, contact_phone: e.target.value})} className="px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
              </div>
              <button type="submit" className="w-full bg-[#0B4D2B] text-white py-2.5 rounded-lg font-medium hover:bg-[#0d5c33] transition-colors">Create Campaign</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
