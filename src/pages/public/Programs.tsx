import { useState } from 'react';
import { usePrograms, useSchedule } from '@/lib/hooks';
import { Clock, User, Calendar } from 'lucide-react';

const days = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];

export default function Programs() {
  const { items: programs } = usePrograms();
  const { items: schedule } = useSchedule();
  const [view, setView] = useState<'schedule' | 'all'>('schedule');
  const [activeDay, setActiveDay] = useState('Monday');

  const daySchedule = schedule.filter((s) => s.day_of_week === activeDay).sort((a, b) => a.start_time.localeCompare(b.start_time));

  return (
    <div>
      <section className="bg-gradient-to-br from-[#0B4D2B] to-[#083d22] text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Programs</h1>
          <p className="text-lg text-white/70 max-w-2xl">Explore our shows and weekly broadcast schedule.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex gap-2 mb-8">
          <button
            onClick={() => setView('schedule')}
            className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-colors ${view === 'schedule' ? 'bg-[#0B4D2B] text-white' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'}`}
          >
            Weekly Schedule
          </button>
          <button
            onClick={() => setView('all')}
            className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-colors ${view === 'all' ? 'bg-[#0B4D2B] text-white' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'}`}
          >
            All Programs
          </button>
        </div>

        {view === 'schedule' ? (
          <>
            <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
              {days.map((day) => (
                <button
                  key={day}
                  onClick={() => setActiveDay(day)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                    activeDay === day ? 'bg-[#C9A227] text-[#0B4D2B]' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
            <div className="card divide-y divide-gray-50">
              {daySchedule.length > 0 ? daySchedule.map((s) => (
                <div key={s.id} className="flex items-center gap-4 p-5 hover:bg-gray-50 transition-colors">
                  <div className="text-right shrink-0 w-24">
                    <div className="text-sm font-semibold text-[#0B4D2B]">{s.start_time.slice(0,5)}</div>
                    <div className="text-xs text-gray-400">{s.end_time.slice(0,5)}</div>
                  </div>
                  <div className="w-1 h-12 bg-[#C9A227] rounded-full" />
                  <div className="flex-1 min-w-0">
                    <div className="font-serif text-lg font-bold text-gray-900">{s.program_title}</div>
                    <div className="text-sm text-gray-500 flex items-center gap-1 mt-0.5"><User className="w-3 h-3" />{s.presenter_name}</div>
                  </div>
                </div>
              )) : (
                <div className="p-8 text-center text-gray-400 text-sm">No programs scheduled for {activeDay}.</div>
              )}
            </div>
          </>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.map((program) => (
              <div key={program.id} className="card p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="badge-green">{program.category}</div>
                  {program.is_live && <span className="badge-red">Live Show</span>}
                </div>
                <h3 className="font-serif text-xl font-bold text-gray-900 mb-2">{program.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">{program.description}</p>
                <div className="flex items-center justify-between text-xs text-gray-400 pt-4 border-t border-gray-50">
                  <span className="flex items-center gap-1"><User className="w-3 h-3" />{program.presenter_name}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{program.duration_minutes} min</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
