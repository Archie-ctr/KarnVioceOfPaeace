import { useState } from 'react';
import PageHeader from '@/components/admin/PageHeader';
import { useInventory } from '@/lib/hooks';
import { supabase } from '@/lib/supabase';
import { Plus, Trash2, X, Package } from 'lucide-react';

export default function AdminInventory() {
  const { items, loading } = useInventory();
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', category: '', serial_number: '', condition: 'good', location: '', purchase_price: 0, supplier: '' });

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    await supabase.from('inventory_items').insert(form);
    setShowModal(false);
    window.location.reload();
  };

  const del = async (id: string) => {
    if (!confirm('Remove this item?')) return;
    await supabase.from('inventory_items').delete().eq('id', id);
    window.location.reload();
  };

  const totalValue = items.reduce((s, i) => s + (i.purchase_price || 0), 0);
  const needsRepair = items.filter((i) => i.condition === 'needs_repair' || i.condition === 'poor').length;

  return (
    <div>
      <PageHeader title="Inventory" subtitle="Studio equipment and supplies" action={
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 bg-[#0B4D2B] text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-[#0d5c33] transition-colors">
          <Plus className="w-4 h-4" /> Add Item
        </button>
      } />

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <div className="stat-card"><div className="flex items-center gap-3"><div className="w-11 h-11 rounded-lg bg-green-50 flex items-center justify-center"><Package className="w-5 h-5 text-[#0B4D2B]" /></div><div><div className="text-sm text-gray-500">Total Items</div><div className="font-serif text-2xl font-bold text-gray-900">{items.length}</div></div></div></div>
        <div className="stat-card"><div className="flex items-center gap-3"><div className="w-11 h-11 rounded-lg bg-yellow-50 flex items-center justify-center"><Package className="w-5 h-5 text-[#C9A227]" /></div><div><div className="text-sm text-gray-500">Total Value</div><div className="font-serif text-2xl font-bold text-gray-900">${totalValue.toLocaleString()}</div></div></div></div>
        <div className="stat-card"><div className="flex items-center gap-3"><div className="w-11 h-11 rounded-lg bg-red-50 flex items-center justify-center"><Package className="w-5 h-5 text-red-600" /></div><div><div className="text-sm text-gray-500">Needs Repair</div><div className="font-serif text-2xl font-bold text-gray-900">{needsRepair}</div></div></div></div>
      </div>

      <div className="card table-wrapper overflow-hidden">
        <table className="data-table">
          <thead>
            <tr>
              <th className="px-6 pt-4">Item</th>
              <th>Category</th>
              <th>Serial #</th>
              <th>Location</th>
              <th>Condition</th>
              <th>Value</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? <tr><td colSpan={7} className="px-6 py-8 text-center text-gray-400">Loading...</td></tr> :
             items.map((item) => (
              <tr key={item.id}>
                <td className="px-6 font-medium text-gray-900">{item.name}</td>
                <td><span className="badge-gray">{item.category}</span></td>
                <td className="text-gray-500 text-xs font-mono">{item.serial_number}</td>
                <td className="text-gray-600">{item.location}</td>
                <td><span className={item.condition === 'excellent' ? 'badge-green' : item.condition === 'good' ? 'badge-gray' : item.condition === 'fair' ? 'badge-gold' : 'badge-red'}>{item.condition.replace('_',' ')}</span></td>
                <td className="font-medium text-gray-900">${(item.purchase_price || 0).toLocaleString()}</td>
                <td><button onClick={() => del(item.id)} className="p-1.5 text-gray-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="font-serif text-xl font-bold text-gray-900">Add Inventory Item</h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={add} className="p-6 space-y-4">
              <input type="text" required placeholder="Item Name" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
              <div className="grid grid-cols-2 gap-4">
                <select value={form.category} onChange={(e) => setForm({...form, category: e.target.value})} className="px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm">
                  <option>Transmitter</option><option>Studio Equipment</option><option>Microphone</option><option>Computer</option><option>Power Equipment</option><option>Antenna</option><option>Headphones</option><option>Other</option>
                </select>
                <input type="text" placeholder="Serial Number" value={form.serial_number} onChange={(e) => setForm({...form, serial_number: e.target.value})} className="px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <select value={form.condition} onChange={(e) => setForm({...form, condition: e.target.value})} className="px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm">
                  <option value="excellent">Excellent</option><option value="good">Good</option><option value="fair">Fair</option><option value="poor">Poor</option><option value="needs_repair">Needs Repair</option>
                </select>
                <input type="text" placeholder="Location" value={form.location} onChange={(e) => setForm({...form, location: e.target.value})} className="px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input type="number" placeholder="Purchase Price" value={form.purchase_price} onChange={(e) => setForm({...form, purchase_price: Number(e.target.value)})} className="px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
                <input type="text" placeholder="Supplier" value={form.supplier} onChange={(e) => setForm({...form, supplier: e.target.value})} className="px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
              </div>
              <button type="submit" className="w-full bg-[#0B4D2B] text-white py-2.5 rounded-lg font-medium hover:bg-[#0d5c33] transition-colors">Add Item</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
