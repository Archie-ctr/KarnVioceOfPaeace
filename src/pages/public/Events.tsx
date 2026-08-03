import { useEvents } from '@/lib/hooks';
import { MapPin, Clock, Users, CalendarDays } from 'lucide-react';
import { IMAGES } from '@/lib/constants';

const eventImages = [IMAGES.community1, IMAGES.liberia1, IMAGES.community2, IMAGES.liberia5];

export default function Events() {
  const { items, loading } = useEvents();
  const upcoming = items.filter((e) => e.status === 'upcoming');
  const past = items.filter((e) => e.status === 'completed');

  const formatDate = (d: string) => new Date(d).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <div>
      <section className="relative h-64 overflow-hidden">
        <img src={IMAGES.community1} alt="Events" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B4D2B]/90 to-[#0B4D2B]/50 flex items-center">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-2">Events</h1>
            <p className="text-lg text-white/70 max-w-2xl">Community events, broadcasts, and celebrations from Radio Karn.</p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="font-serif text-2xl font-bold text-gray-900 mb-6">Upcoming Events</h2>
        {loading ? (
          <div className="grid md:grid-cols-2 gap-6">
            {[...Array(4)].map((_, i) => <div key={i} className="card p-6 h-48 animate-pulse bg-gray-50" />)}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {upcoming.map((event, i) => (
              <div key={event.id} className="card overflow-hidden hover:shadow-md transition-shadow">
                <div className="h-40 bg-gray-100 overflow-hidden">
                  <img src={eventImages[i % eventImages.length]} alt={event.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-xl bg-[#0B4D2B] flex flex-col items-center justify-center shrink-0 text-white">
                      <span className="text-xs font-medium uppercase">{new Date(event.event_date).toLocaleDateString('en-US',{month:'short'})}</span>
                      <span className="text-2xl font-bold leading-none">{new Date(event.event_date).getDate()}</span>
                    </div>
                    <div className="flex-1">
                      <div className="badge-green mb-2">{event.category}</div>
                      <h3 className="font-serif text-xl font-bold text-gray-900 mb-1">{event.title}</h3>
                      <p className="text-sm text-gray-500 mb-3 line-clamp-2">{event.description}</p>
                      <div className="flex flex-wrap gap-4 text-xs text-gray-400">
                        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{event.location}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{event.event_time}</span>
                        <span className="flex items-center gap-1"><Users className="w-3 h-3" />{event.registered_count}/{event.max_attendees}</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-50 flex items-center justify-between">
                    <span className="text-sm font-medium text-[#0B4D2B]">{event.is_free ? 'Free Entry' : `$${event.ticket_price}`}</span>
                    <button className="bg-[#0B4D2B] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#0d5c33] transition-colors">
                      Register
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {past.length > 0 && (
          <>
            <h2 className="font-serif text-2xl font-bold text-gray-900 mb-6">Past Events</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {past.map((event) => (
                <div key={event.id} className="card p-5 opacity-75">
                  <div className="badge-gray mb-2">{event.category}</div>
                  <h3 className="font-serif text-lg font-bold text-gray-700">{event.title}</h3>
                  <div className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                    <CalendarDays className="w-3 h-3" />{formatDate(event.event_date)}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
