import { useDepartments } from '@/lib/hooks';
import { Newspaper, Trophy, GraduationCap, Wheat, HeartPulse, Music, Church, Cpu, Megaphone, Wallet, Users, Briefcase } from 'lucide-react';

const deptIcons: Record<string, any> = {
  News: Newspaper, Sports: Trophy, Education: GraduationCap, Agriculture: Wheat,
  Health: HeartPulse, Entertainment: Music, Religion: Church, Engineering: Cpu,
  Marketing: Megaphone, Finance: Wallet, 'Human Resources': Users, Administration: Briefcase,
};

export default function Departments() {
  const { items, loading } = useDepartments();

  return (
    <div>
      <section className="bg-gradient-to-br from-[#0B4D2B] to-[#083d22] text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Departments</h1>
          <p className="text-lg text-white/70 max-w-2xl">The dedicated teams behind Radio Karn's programming and operations.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => <div key={i} className="card p-6 h-48 animate-pulse bg-gray-50" />)}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((dept) => {
              const Icon = deptIcons[dept.name] || Briefcase;
              return (
                <div key={dept.id} className="card p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-green-50 flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6 text-[#0B4D2B]" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-serif text-xl font-bold text-gray-900">{dept.name}</h3>
                      <p className="text-sm text-gray-500 mt-1.5 leading-relaxed">{dept.description}</p>
                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-50">
                        <div className="text-xs text-gray-400">
                          Head: <span className="text-gray-600 font-medium">{dept.head_name}</span>
                        </div>
                        <div className="badge-green">{dept.employee_count} staff</div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
