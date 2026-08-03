import { useState } from 'react';
import PageHeader from '@/components/admin/PageHeader';
import { useDepartments, useEmployees } from '@/lib/hooks';
import { supabase } from '@/lib/supabase';
import { Plus, Trash2, X, Building2, Users } from 'lucide-react';

export default function AdminDepartments() {
  const { items, loading } = useDepartments();
  const { items: employees } = useEmployees();
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', description: '', head_name: '', employee_count: 0 });

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    await supabase.from('departments').insert(form);
    setShowModal(false);
    window.location.reload();
  };

  const del = async (id: string) => {
    if (!confirm('Delete this department?')) return;
    await supabase.from('departments').delete().eq('id', id);
    window.location.reload();
  };

  return (
    <div>
      <PageHeader title="Departments" subtitle="Manage station departments" action={
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 bg-[#0B4D2B] text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-[#0d5c33] transition-colors">
          <Plus className="w-4 h-4" /> Add Department
        </button>
      } />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {loading ? [...Array(6)].map((_, i) => <div key={i} className="card p-6 h-40 animate-pulse bg-gray-50" />) :
         items.map((dept) => {
          const deptStaff = employees.filter((e) => e.department_name === dept.name);
          return (
            <div key={dept.id} className="card p-6">
              <div className="flex items-start justify-between mb-3">
                <div className="w-11 h-11 rounded-lg bg-green-50 flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-[#0B4D2B]" />
                </div>
                <button onClick={() => del(dept.id)} className="p-1.5 text-gray-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
              </div>
              <h3 className="font-serif text-lg font-bold text-gray-900">{dept.name}</h3>
              <p className="text-sm text-gray-500 mt-1 line-clamp-2">{dept.description}</p>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-50 text-xs">
                <span className="text-gray-400">Head: <span className="text-gray-600 font-medium">{dept.head_name}</span></span>
                <span className="flex items-center gap-1 text-gray-500"><Users className="w-3 h-3" />{deptStaff.length}</span>
              </div>
            </div>
          );
         })}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="font-serif text-xl font-bold text-gray-900">Add Department</h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={add} className="p-6 space-y-4">
              <input type="text" required placeholder="Department Name" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
              <textarea rows={3} required placeholder="Description" value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
              <input type="text" placeholder="Department Head" value={form.head_name} onChange={(e) => setForm({...form, head_name: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
              <button type="submit" className="w-full bg-[#0B4D2B] text-white py-2.5 rounded-lg font-medium hover:bg-[#0d5c33] transition-colors">Add Department</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
