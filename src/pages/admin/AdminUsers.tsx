import { useState, useEffect } from 'react';
import PageHeader from '@/components/admin/PageHeader';
import { supabase } from '@/lib/supabase';
import { ROLES } from '@/lib/constants';
import { Plus, Trash2, X, UserCog, Shield, Mail, Phone } from 'lucide-react';

interface UserRow {
  id: string;
  full_name: string;
  email: string;
  role: string;
  department_name?: string;
  phone?: string;
  is_active: boolean;
  created_at: string;
}

export default function AdminUsers() {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ full_name: '', email: '', role: 'journalist', department_name: '', phone: '' });

  useEffect(() => {
    supabase.from('user_profiles').select('*').order('created_at', { ascending: false }).then(({ data }) => {
      setUsers((data || []) as UserRow[]);
      setLoading(false);
    });
  }, []);

  const addUser = async (e: React.FormEvent) => {
    e.preventDefault();
    const { data } = await supabase.auth.admin.createUser({
      email: form.email,
      password: '1234',
    }).then(async (res: any) => {
      if (res.error) {
        alert('Could not create auth user. Creating profile only.');
      }
      const userId = res.data?.user?.id;
      await supabase.from('user_profiles').insert({
        ...form,
        user_id: userId,
        is_active: true,
      });
      return res;
    });

    const { data: newProfiles } = await supabase.from('user_profiles').select('*').order('created_at', { ascending: false });
    setUsers((newProfiles || []) as UserRow[]);
    setShowModal(false);
    setForm({ full_name: '', email: '', role: 'journalist', department_name: '', phone: '' });
  };

  const delUser = async (id: string) => {
    if (!confirm('Remove this user profile?')) return;
    await supabase.from('user_profiles').delete().eq('id', id);
    setUsers(users.filter((u) => u.id !== id));
  };

  const updateRole = async (id: string, role: string) => {
    await supabase.from('user_profiles').update({ role, updated_at: new Date().toISOString() }).eq('id', id);
    setUsers(users.map((u) => (u.id === id ? { ...u, role } : u)));
  };

  return (
    <div>
      <PageHeader title="User Management" subtitle="Manage staff accounts, roles, and permissions" action={
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 bg-[#0B4D2B] text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-[#0d5c33] transition-colors">
          <Plus className="w-4 h-4" /> Add User
        </button>
      } />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="stat-card"><div className="flex items-center gap-3"><div className="w-11 h-11 rounded-lg bg-green-50 flex items-center justify-center"><UserCog className="w-5 h-5 text-[#0B4D2B]" /></div><div><div className="text-sm text-gray-500">Total Users</div><div className="font-serif text-2xl font-bold text-gray-900">{users.length}</div></div></div></div>
        <div className="stat-card"><div className="flex items-center gap-3"><div className="w-11 h-11 rounded-lg bg-yellow-50 flex items-center justify-center"><Shield className="w-5 h-5 text-[#C9A227]" /></div><div><div className="text-sm text-gray-500">Admin Roles</div><div className="font-serif text-2xl font-bold text-gray-900">{users.filter((u) => ['super_admin','station_director','deputy_manager','administrator'].includes(u.role)).length}</div></div></div></div>
        <div className="stat-card"><div className="flex items-center gap-3"><div className="w-11 h-11 rounded-lg bg-blue-50 flex items-center justify-center"><UserCog className="w-5 h-5 text-blue-600" /></div><div><div className="text-sm text-gray-500">Staff Roles</div><div className="font-serif text-2xl font-bold text-gray-900">{users.filter((u) => !['super_admin','station_director','deputy_manager','administrator','registered_listener','guest'].includes(u.role)).length}</div></div></div></div>
        <div className="stat-card"><div className="flex items-center gap-3"><div className="w-11 h-11 rounded-lg bg-green-50 flex items-center justify-center"><Shield className="w-5 h-5 text-green-600" /></div><div><div className="text-sm text-gray-500">Active</div><div className="font-serif text-2xl font-bold text-gray-900">{users.filter((u) => u.is_active).length}</div></div></div></div>
      </div>

      <div className="card table-wrapper overflow-hidden">
        <table className="data-table">
          <thead>
            <tr>
              <th className="px-6 pt-4">Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Department</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? <tr><td colSpan={6} className="px-6 py-8 text-center text-gray-400">Loading...</td></tr> :
             users.length === 0 ? <tr><td colSpan={6} className="px-6 py-8 text-center text-gray-400">No users found.</td></tr> :
             users.map((user) => (
              <tr key={user.id}>
                <td className="px-6">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#0B4D2B] text-white flex items-center justify-center text-xs font-medium">{user.full_name.split(' ').map(n => n[0]).join('').slice(0,2)}</div>
                    <span className="font-medium text-gray-900">{user.full_name}</span>
                  </div>
                </td>
                <td className="text-gray-600">{user.email}</td>
                <td>
                  <select value={user.role} onChange={(e) => updateRole(user.id, e.target.value)} className="text-xs border border-gray-200 rounded-md px-2 py-1 focus:outline-none focus:ring-1 focus:ring-[#0B4D2B]">
                    {ROLES.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
                  </select>
                </td>
                <td className="text-gray-600">{user.department_name || '—'}</td>
                <td><span className={user.is_active ? 'badge-green' : 'badge-gray'}>{user.is_active ? 'Active' : 'Inactive'}</span></td>
                <td><button onClick={() => delUser(user.id)} className="p-1.5 text-gray-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Role Reference */}
      <div className="card p-6 mt-6">
        <h3 className="font-serif text-lg font-bold text-gray-900 mb-4">Role & Responsibilities</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {ROLES.map((role, i) => (
            <div key={role.id} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50">
              <div className="w-7 h-7 rounded-full bg-[#0B4D2B] text-white flex items-center justify-center text-xs font-bold shrink-0">{i + 1}</div>
              <div>
                <div className="text-sm font-medium text-gray-900">{role.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="font-serif text-xl font-bold text-gray-900">Add User</h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={addUser} className="p-6 space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Full Name</label>
                <input type="text" required value={form.full_name} onChange={(e) => setForm({...form, full_name: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="email" required value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Role</label>
                <select value={form.role} onChange={(e) => setForm({...form, role: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm">
                  {ROLES.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="Department" value={form.department_name} onChange={(e) => setForm({...form, department_name: e.target.value})} className="px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
                <input type="tel" placeholder="Phone" value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} className="px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
              </div>
              <div className="bg-yellow-50 text-yellow-700 px-4 py-2.5 rounded-lg text-xs">
                Default password will be set to: <span className="font-mono font-bold">1234</span>
              </div>
              <button type="submit" className="w-full bg-[#0B4D2B] text-white py-2.5 rounded-lg font-medium hover:bg-[#0d5c33] transition-colors">Create User</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
