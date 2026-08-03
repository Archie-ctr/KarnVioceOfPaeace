import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ComponentType<{ className?: string }>;
  trend?: { value: string; up: boolean };
  color?: string;
}

export default function StatCard({ label, value, icon: Icon, trend, color = 'green' }: StatCardProps) {
  const colorMap: Record<string, string> = {
    green: 'bg-green-50 text-[#0B4D2B]',
    gold: 'bg-yellow-50 text-[#C9A227]',
    red: 'bg-red-50 text-red-600',
    blue: 'bg-blue-50 text-blue-600',
  };

  return (
    <div className="stat-card">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 mb-1">{label}</p>
          <p className="font-serif text-2xl font-bold text-gray-900">{value}</p>
        </div>
        <div className={`w-11 h-11 rounded-lg flex items-center justify-center ${colorMap[color]}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      {trend && (
        <div className="flex items-center gap-1 mt-3 text-xs">
          {trend.up ? (
            <TrendingUp className="w-3.5 h-3.5 text-green-600" />
          ) : (
            <TrendingDown className="w-3.5 h-3.5 text-red-500" />
          )}
          <span className={trend.up ? 'text-green-600' : 'text-red-500'}>{trend.value}</span>
          <span className="text-gray-400">vs last month</span>
        </div>
      )}
    </div>
  );
}
