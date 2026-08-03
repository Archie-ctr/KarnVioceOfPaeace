import { useState } from 'react';
import PageHeader from '@/components/admin/PageHeader';
import { useEmployees, useDepartments } from '@/lib/hooks';
import { supabase } from '@/lib/supabase';
import { Plus, Trash2, X, Users, UserCheck, UserX, Clock } from 'lucide-react';

export default function AdminHR() {
  const { items, loading } = useEmployees();
  const { items: departments } = useDepartments();
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', role: '', department_name: '', hire_date: '', salary: 0 });

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    await supabase.from('employees').insert({ ...form, status: 'active' });
    setShowModal(false);
    window.location.reload();
  };

  const del = async (id: string) => {
    if (!confirm('Remove this employee?')) return;
    await supabase.from('employees').delete().eq('id', id);
    window.location.reload();
  };

  const active = items.filter((e) => e.status === 'active').length;
  const onLeave = items.filter((e) => e.status === 'on_leave').length;
  const totalSalary = items.filter((e) => e.status === 'active').reduce((s, e) => s + (e.salary || 0), 0);

  return (
    <div>
      <PageHeader title="Human Resources" subtitle="Manage employees, attendance, and payroll" action={
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 bg-[#0B4D2B] text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-[#0d5c33] transition-colors">
          <Plus className="w-4 h-4" /> Add Employee
        </button>
      } />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="stat-card"><div className="flex items-center gap-3"><div className="w-11 h-11 rounded-lg bg-green-50 flex items-center justify-center"><Users className="w-5 h-5 text-[#0B4D2B]" /></div><div><div className="text-sm text-gray-500">Total Staff</div><div className="font-serif text-2xl font-bold text-gray-900">{items.length}</div></div></div></div>
        <div className="stat-card"><div className="flex items-center gap-3"><div className="w-11 h-11 rounded-lg bg-green-50 flex items-center justify-center"><UserCheck className="w-5 h-5 text-green-600" /></div><div><div className="text-sm text-gray-500">Active</div><div className="font-serif text-2xl font-bold text-gray-900">{active}</div></div></div></div>
        <div className="stat-card"><div className="flex items-center gap-3"><div className="w-11 h-11 rounded-lg bg-yellow-50 flex items-center justify-center"><Clock className="w-5 h-5 text-[#C9A227]" /></div><div><div className="text-sm text-gray-500">On Leave</div><div className="font-serif text-2xl font-bold text-gray-900">{onLeave}</div></div></div></div>
        <div className="stat-card"><div className="flex items-center gap-3"><div className="w-11 h-11 rounded-lg bg-blue-50 flex items-center justify-center"><UserX className="w-5 h-5 text-blue-600" /></div><div><div className="text-sm text-gray-500">Monthly Payroll</div><div className="font-serif text-2xl font-bold text-gray-900">${totalSalary.toLocaleString()}</div></div></div></div>
      </div>

      <div className="card table-wrapper overflow-hidden">
        <table className="data-table">
          <thead>
            <tr>
              <th className="px-6 pt-4">Name</th>
              <th>Role</th>
              <th>Department</th>
              <th>Hire Date</th>
              <th>Salary</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? <tr><td colSpan={7} className="px-6 py-8 text-center text-gray-400">Loading...</td></tr> :
             items.map((emp) => (
              <tr key={emp.id}>
                <td className="px-6">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#0B4D2B] text-white flex items-center justify-center text-xs font-medium">{emp.name.split(' ').map(n => n[0]).join('').slice(0,2)}</div>
                    <div><div className="font-medium text-gray-900">{emp.name}</div><div className="text-xs text-gray-400">{emp.email}</div></div>
                  </div>
                </td>
                <td className="text-gray-600">{emp.role}</td>
                <td><span className="badge-gray">{emp.department_name}</span></td>
                <td className="text-gray-500 text-xs">{emp.hire_date}</td>
                <td className="font-medium text-gray-900">${(emp.salary || 0).toLocaleString()}</td>
                <td><span className={emp.status === 'active' ? 'badge-green' : emp.status === 'on_leave' ? 'badge-gold' : 'badge-gray'}>{emp.status.replace('_',' ')}</span></td>
                <td><button onClick={() => del(emp.id)} className="p-1.5 text-gray-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="font-serif text-xl font-bold text-gray-900">Add Employee</h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={add} className="p-6 space-y-4">
              <input type="text" required placeholder="Full Name" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
              <div className="grid grid-cols-2 gap-4">
                <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} className="px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
                <input type="tel" placeholder="Phone" value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} className="px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
              </div>
              <input type="text" required placeholder="Role / Position" value={form.role} onChange={(e) => setForm({...form, role: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
              <select value={form.department_name} onChange={(e) => setForm({...form, department_name: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm">
                <option value="">Select Department</option>
                {departments.map((d) => <option key={d.id}>{d.name}</option>)}
              </select>
              <div className="grid grid-cols-2 gap-4">
                <input type="date" required value={form.hire_date} onChange={(e) => setForm({...form, hire_date: e.target.value})} className="px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
                <input type="number" placeholder="Salary" value={form.salary} onChange={(e) => setForm({...form, salary: Number(e.target.value)})} className="px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
              </div>
              <button type="submit" className="w-full bg-[#0B4D2B] text-white py-2.5 rounded-lg font-medium hover:bg-[#0d5c33] transition-colors">Add Employee</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
