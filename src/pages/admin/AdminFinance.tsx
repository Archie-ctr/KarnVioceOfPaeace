import PageHeader from '@/components/admin/PageHeader';
import { useAdvertisements, useDonations } from '@/lib/hooks';
import { DollarSign, TrendingUp, Heart, Wallet } from 'lucide-react';

export default function AdminFinance() {
  const { items: ads } = useAdvertisements();
  const { items: donations } = useDonations();

  const adRevenue = ads.reduce((s, a) => s + (a.amount || 0), 0);
  const donationRevenue = donations.reduce((s, d) => s + d.amount, 0);
  const totalIncome = adRevenue + donationRevenue;
  const expenses = 18500; // Demo expense figure
  const net = totalIncome - expenses;

  return (
    <div>
      <PageHeader title="Finance" subtitle="Income, expenses, donations, and budgets" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="stat-card"><div className="flex items-center gap-3"><div className="w-11 h-11 rounded-lg bg-green-50 flex items-center justify-center"><DollarSign className="w-5 h-5 text-[#0B4D2B]" /></div><div><div className="text-sm text-gray-500">Total Income</div><div className="font-serif text-2xl font-bold text-gray-900">${totalIncome.toLocaleString()}</div></div></div></div>
        <div className="stat-card"><div className="flex items-center gap-3"><div className="w-11 h-11 rounded-lg bg-yellow-50 flex items-center justify-center"><TrendingUp className="w-5 h-5 text-[#C9A227]" /></div><div><div className="text-sm text-gray-500">Ad Revenue</div><div className="font-serif text-2xl font-bold text-gray-900">${adRevenue.toLocaleString()}</div></div></div></div>
        <div className="stat-card"><div className="flex items-center gap-3"><div className="w-11 h-11 rounded-lg bg-red-50 flex items-center justify-center"><Heart className="w-5 h-5 text-red-600" /></div><div><div className="text-sm text-gray-500">Donations</div><div className="font-serif text-2xl font-bold text-gray-900">${donationRevenue.toLocaleString()}</div></div></div></div>
        <div className="stat-card"><div className="flex items-center gap-3"><div className="w-11 h-11 rounded-lg bg-blue-50 flex items-center justify-center"><Wallet className="w-5 h-5 text-blue-600" /></div><div><div className="text-sm text-gray-500">Net Balance</div><div className={`font-serif text-2xl font-bold ${net >= 0 ? 'text-green-600' : 'text-red-500'}`}>${net.toLocaleString()}</div></div></div></div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="font-serif text-lg font-bold text-gray-900 mb-4">Recent Donations</h3>
          <div className="space-y-3">
            {donations.map((d) => (
              <div key={d.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div>
                  <div className="text-sm font-medium text-gray-900">{d.is_anonymous ? 'Anonymous' : d.donor_name}</div>
                  <div className="text-xs text-gray-400">{d.purpose} · {d.payment_method}</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-[#0B4D2B]">${d.amount.toLocaleString()}</div>
                  <div className="text-xs text-gray-400">{new Date(d.created_at).toLocaleDateString()}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-6">
          <h3 className="font-serif text-lg font-bold text-gray-900 mb-4">Ad Revenue Breakdown</h3>
          <div className="space-y-3">
            {ads.map((a) => (
              <div key={a.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div>
                  <div className="text-sm font-medium text-gray-900">{a.client_name}</div>
                  <div className="text-xs text-gray-400">{a.campaign_name}</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-[#0B4D2B]">${(a.amount || 0).toLocaleString()}</div>
                  <span className={a.status === 'active' ? 'badge-green' : 'badge-gray'}>{a.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card p-6 mt-6">
        <h3 className="font-serif text-lg font-bold text-gray-900 mb-4">Monthly Budget Overview</h3>
        <div className="space-y-4">
          {[
            { label: 'Staff Salaries', budget: 12000, spent: 11500 },
            { label: 'Equipment Maintenance', budget: 3000, spent: 2100 },
            { label: 'Broadcast Operations', budget: 2500, spent: 2400 },
            { label: 'Marketing & Outreach', budget: 1500, spent: 1200 },
            { label: 'Administrative', budget: 1500, spent: 1300 },
          ].map((item) => (
            <div key={item.label}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-gray-600">{item.label}</span>
                <span className="text-sm text-gray-400">${item.spent.toLocaleString()} / ${item.budget.toLocaleString()}</span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${(item.spent/item.budget) > 0.9 ? 'bg-red-500' : 'bg-[#0B4D2B]'}`} style={{ width: `${(item.spent/item.budget)*100}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
