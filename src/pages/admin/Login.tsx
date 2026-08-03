import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/lib/auth';
import { Lock, Mail, ArrowRight, Eye, EyeOff, ChevronDown, User } from 'lucide-react';
import { IMAGES, ROLES } from '@/lib/constants';

interface AccountInfo {
  email: string;
  name: string;
  role: string;
  department: string;
}

const ACCOUNTS: AccountInfo[] = [
  { email: 'superadmin@radiokarn.lr', name: 'Super Admin', role: 'super_admin', department: 'Administration' },
  { email: 'director@radiokarn.lr', name: 'Moses Karmo', role: 'station_director', department: 'Administration' },
  { email: 'deputy@radiokarn.lr', name: 'Deputy Manager', role: 'deputy_manager', department: 'Administration' },
  { email: 'admin@radiokarn.lr', name: 'System Administrator', role: 'administrator', department: 'Administration' },
  { email: 'newsdirector@radiokarn.lr', name: 'News Director', role: 'news_director', department: 'News' },
  { email: 'editor@radiokarn.lr', name: 'James Kollie', role: 'news_editor', department: 'News' },
  { email: 'journalist@radiokarn.lr', name: 'Linda Pewu', role: 'journalist', department: 'News' },
  { email: 'programs@radiokarn.lr', name: 'Program Manager', role: 'program_manager', department: 'Programs' },
  { email: 'presenter@radiokarn.lr', name: 'Agnes Flomo', role: 'presenter', department: 'Education' },
  { email: 'producer@radiokarn.lr', name: 'Rev. Peter Mulbah', role: 'producer', department: 'Religion' },
  { email: 'dj@radiokarn.lr', name: 'DJ Tony Nimba', role: 'dj', department: 'Entertainment' },
  { email: 'engmanager@radiokarn.lr', name: 'Eng. Manager', role: 'engineering_manager', department: 'Engineering' },
  { email: 'engineer@radiokarn.lr', name: 'Francis Tamba', role: 'broadcast_engineer', department: 'Engineering' },
  { email: 'marketing@radiokarn.lr', name: 'Cecilia Sumo', role: 'marketing_manager', department: 'Marketing' },
  { email: 'finmanager@radiokarn.lr', name: 'Finance Manager', role: 'finance_manager', department: 'Finance' },
  { email: 'accountant@radiokarn.lr', name: 'Emmanuel Gboe', role: 'accountant', department: 'Finance' },
  { email: 'hr@radiokarn.lr', name: 'Grace Pewee', role: 'hr_manager', department: 'Human Resources' },
  { email: 'itadmin@radiokarn.lr', name: 'IT Administrator', role: 'it_admin', department: 'Engineering' },
  { email: 'receptionist@radiokarn.lr', name: 'Station Receptionist', role: 'receptionist', department: 'Administration' },
  { email: 'librarian@radiokarn.lr', name: 'Media Archivist', role: 'librarian', department: 'Administration' },
  { email: 'listener@radiokarn.lr', name: 'Registered Listener', role: 'registered_listener', department: '—' },
  { email: 'guest@radiokarn.lr', name: 'Guest Visitor', role: 'guest', department: '—' },
];

export default function Login() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('1234');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showAccounts, setShowAccounts] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const { error } = await signIn(email, password);
    setLoading(false);
    if (error) {
      setError(error);
    } else {
      navigate('/admin');
    }
  };

  const fillAccount = (acct: AccountInfo) => {
    setEmail(acct.email);
    setPassword('1234');
    setShowAccounts(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8F9FA] px-4 py-8">
      <div className="max-w-md w-full">
        <div className="text-center mb-6">
          <img src={IMAGES.logo} alt="Radio Karn" className="w-20 h-20 rounded-xl object-cover mx-auto mb-3" />
          <h1 className="font-serif text-2xl font-bold text-[#0B4D2B]">Radio Karn Management</h1>
          <p className="text-sm text-gray-500 mt-1">Sign in to the broadcasting management system</p>
        </div>

        <form onSubmit={handleSubmit} className="card p-6 sm:p-8 space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1.5 block">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@radiokarn.lr"
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 mb-1.5 block">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm"
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">{error}</div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#0B4D2B] text-white py-3 rounded-lg font-medium hover:bg-[#0d5c33] transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign In'}
            {!loading && <ArrowRight className="w-4 h-4" />}
          </button>

          <div className="text-center text-xs text-gray-400">
            Default password for all accounts: <span className="font-mono font-bold text-gray-600">1234</span>
          </div>
        </form>

        {/* Account list toggle */}
        <button
          onClick={() => setShowAccounts(!showAccounts)}
          className="w-full mt-4 flex items-center justify-between px-4 py-3 rounded-lg bg-white border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
        >
          <span className="flex items-center gap-2">
            <User className="w-4 h-4 text-[#0B4D2B]" />
            All Staff Accounts ({ACCOUNTS.length})
          </span>
          <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${showAccounts ? 'rotate-180' : ''}`} />
        </button>

        {/* Account list */}
        {showAccounts && (
          <div className="mt-3 card p-3 max-h-80 overflow-y-auto">
            <div className="text-xs text-gray-400 mb-2 px-2">Click any account to auto-fill the login form. Password: <span className="font-mono font-bold">1234</span></div>
            <div className="space-y-1">
              {ACCOUNTS.map((acct, i) => {
                const roleLabel = ROLES.find((r) => r.id === acct.role)?.label || acct.role;
                return (
                  <button
                    key={acct.email}
                    onClick={() => fillAccount(acct)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-green-50 transition-colors text-left"
                  >
                    <div className="w-8 h-8 rounded-full bg-[#0B4D2B] text-white flex items-center justify-center text-xs font-bold shrink-0">
                      {i + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-900 truncate">{roleLabel}</div>
                      <div className="text-xs text-gray-400 truncate">{acct.email}</div>
                    </div>
                    <div className="badge-gray text-xs shrink-0">{acct.department}</div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="text-center mt-6">
          <a href="/" className="text-sm text-gray-500 hover:text-[#0B4D2B] transition-colors">← Back to website</a>
        </div>
      </div>
    </div>
  );
}
