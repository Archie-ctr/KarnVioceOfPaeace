import PageHeader from '@/components/admin/PageHeader';
import { FileBarChart, FileText, Download, TrendingUp } from 'lucide-react';

const reportTypes = [
  { name: 'Programs Report', desc: 'Broadcast schedule, program performance, and presenter assignments', icon: FileBarChart, color: 'green' },
  { name: 'Finance Report', desc: 'Income, expenses, donations, and budget utilization', icon: TrendingUp, color: 'gold' },
  { name: 'HR Report', desc: 'Employee attendance, leave, payroll, and performance', icon: FileText, color: 'blue' },
  { name: 'News Report', desc: 'Articles published, views, categories, and author performance', icon: FileText, color: 'green' },
  { name: 'Inventory Report', desc: 'Equipment status, maintenance, and asset valuation', icon: FileBarChart, color: 'gold' },
  { name: 'Advertisement Report', desc: 'Campaign performance, revenue, and client summary', icon: TrendingUp, color: 'blue' },
];

export default function AdminReports() {
  return (
    <div>
      <PageHeader title="Reports" subtitle="Generate and export reports across all modules" />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {reportTypes.map((report) => {
          const colorMap: Record<string, string> = {
            green: 'bg-green-50 text-[#0B4D2B]',
            gold: 'bg-yellow-50 text-[#C9A227]',
            blue: 'bg-blue-50 text-blue-600',
          };
          return (
            <div key={report.name} className="card p-6">
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${colorMap[report.color]}`}>
                <report.icon className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-lg font-bold text-gray-900 mb-1">{report.name}</h3>
              <p className="text-sm text-gray-500 mb-4">{report.desc}</p>
              <div className="flex gap-2">
                <button className="flex-1 flex items-center justify-center gap-1.5 bg-[#0B4D2B] text-white py-2 rounded-lg text-sm font-medium hover:bg-[#0d5c33] transition-colors">
                  <Download className="w-3.5 h-3.5" /> PDF
                </button>
                <button className="flex-1 flex items-center justify-center gap-1.5 bg-gray-50 text-gray-700 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors">
                  <FileText className="w-3.5 h-3.5" /> Excel
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="card p-6 mt-6">
        <h3 className="font-serif text-lg font-bold text-gray-900 mb-4">Recent Reports</h3>
        <div className="space-y-2">
          {[
            { name: 'Monthly Finance Report - January 2025', date: '2025-02-01', type: 'Finance' },
            { name: 'Q4 Programs Performance Report', date: '2025-01-15', type: 'Programs' },
            { name: 'Annual HR Summary 2024', date: '2025-01-05', type: 'HR' },
            { name: 'News Analytics - December 2024', date: '2025-01-02', type: 'News' },
          ].map((r, i) => (
            <div key={i} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-gray-50 flex items-center justify-center"><FileText className="w-4 h-4 text-gray-400" /></div>
                <div>
                  <div className="text-sm font-medium text-gray-900">{r.name}</div>
                  <div className="text-xs text-gray-400">{r.date}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="badge-gray">{r.type}</span>
                <button className="p-1.5 text-gray-400 hover:text-[#0B4D2B]"><Download className="w-4 h-4" /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
