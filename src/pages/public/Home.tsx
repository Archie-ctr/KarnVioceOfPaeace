import { Link } from 'react-router-dom';
import { Calendar, Clock, User, ArrowRight, Mic, CalendarDays, Headphones, ChevronRight } from 'lucide-react';
import HeroSlider from '@/components/HeroSlider';
import RadioPlayer from '@/components/RadioPlayer';
import NewsTicker from '@/components/NewsTicker';
import SectionHeading from '@/components/SectionHeading';
import { useNews, usePrograms, useSchedule, usePodcasts, useEvents } from '@/lib/hooks';
import { IMAGES, NEWS_IMAGES } from '@/lib/constants';

const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const today = days[new Date().getDay()];

export default function Home() {
  const { items: news } = useNews();
  const { items: programs } = usePrograms();
  const { items: schedule } = useSchedule();
  const { items: podcasts } = usePodcasts();
  const { items: events } = useEvents();

  const publishedNews = news.filter((n) => n.status === 'published');
  const featured = publishedNews.filter((n) => n.is_featured).slice(0, 1);
  const latest = publishedNews.filter((n) => !featured.includes(n)).slice(0, 4);
  const todaysSchedule = schedule.filter((s) => s.day_of_week === today).slice(0, 6);
  const upcomingEvents = events.filter((e) => e.status === 'upcoming').slice(0, 3);
  const latestPodcasts = podcasts.slice(0, 3);
  const featuredPrograms = programs.filter((p) => p.status === 'active').slice(0, 4);

  const formatDate = (d: string) => {
    const date = new Date(d);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const getImageForIndex = (i: number) => NEWS_IMAGES[i % NEWS_IMAGES.length];

  return (
    <div>
      <NewsTicker />
      <HeroSlider />

      {/* Live Radio + Quick Info */}
      <section className="bg-[#F8F9FA] py-10">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <RadioPlayer />
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
            <div className="card p-4 flex items-center gap-3">
              <img src={IMAGES.radioStudio1} alt="Live" className="w-14 h-14 rounded-lg object-cover" />
              <div>
                <div className="text-sm font-medium text-gray-900">Now Broadcasting</div>
                <div className="text-xs text-gray-400">24/7 Live Stream · 102.5 FM</div>
              </div>
            </div>
            <div className="card p-4 flex items-center gap-3">
              <img src={IMAGES.liberia1} alt="Community" className="w-14 h-14 rounded-lg object-cover" />
              <div>
                <div className="text-sm font-medium text-gray-900">Serving Nimba County</div>
                <div className="text-xs text-gray-400">500,000+ Listeners</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest News - Newspaper Layout */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <SectionHeading title="Latest News" subtitle="Stories from Nimba County and across Liberia" action={{ label: 'All News', to: '/news' }} />
        <div className="grid lg:grid-cols-2 gap-8">
          {featured[0] && (
            <Link to={`/news/${featured[0].slug || featured[0].id}`} className="group">
              <div className="relative h-80 rounded-xl overflow-hidden bg-gray-100 mb-4">
                <img src={getImageForIndex(0)} alt={featured[0].title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 left-4 bg-[#C9A227] text-[#0B4D2B] px-3 py-1 rounded-full text-xs font-semibold">Featured</div>
              </div>
              <div className="badge-gold mb-2">{featured[0].category}</div>
              <h3 className="font-serif text-2xl font-bold text-gray-900 group-hover:text-[#0B4D2B] transition-colors mb-2">{featured[0].title}</h3>
              <p className="text-gray-600 leading-relaxed">{featured[0].excerpt}</p>
              <div className="flex items-center gap-4 mt-3 text-xs text-gray-400">
                <span className="flex items-center gap-1"><User className="w-3 h-3" />{featured[0].author_name}</span>
                <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{formatDate(featured[0].published_at || featured[0].created_at)}</span>
              </div>
            </Link>
          )}
          <div className="space-y-6">
            {latest.map((article, i) => (
              <Link key={article.id} to={`/news/${article.slug || article.id}`} className="group flex gap-4 pb-6 border-b border-gray-100 last:border-0">
                <div className="w-28 h-28 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                  <img src={getImageForIndex(i + 1)} alt={article.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="badge-green mb-1.5">{article.category}</div>
                  <h4 className="font-serif text-lg font-bold text-gray-900 group-hover:text-[#0B4D2B] transition-colors leading-snug">{article.title}</h4>
                  <p className="text-sm text-gray-500 mt-1 line-clamp-2">{article.excerpt}</p>
                  <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                    <span>{article.author_name}</span>
                    <span>{formatDate(article.published_at || article.created_at)}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      <section className="bg-[#F8F9FA] py-16">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading title="Featured Programs" subtitle="Our signature shows on 102.5 FM" action={{ label: 'All Programs', to: '/programs' }} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredPrograms.map((program, i) => (
              <div key={program.id} className="card overflow-hidden hover:shadow-md transition-shadow">
                <div className="h-40 bg-gray-100 overflow-hidden">
                  <img src={[IMAGES.radioStudio1, IMAGES.radioPresenter1, IMAGES.radioStudio2, IMAGES.radioPresenter2][i % 4]} alt={program.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-5">
                  <div className="badge-gray mb-2">{program.category}</div>
                  <h3 className="font-serif text-lg font-bold text-gray-900 mb-1">{program.title}</h3>
                  <p className="text-sm text-gray-500 line-clamp-2 mb-3">{program.description}</p>
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span className="flex items-center gap-1"><User className="w-3 h-3" />{program.presenter_name}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{program.duration_minutes} min</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Today's Schedule + Upcoming Events */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <SectionHeading title={`Today's Schedule`} subtitle={`${today}'s lineup on 102.5 FM`} action={{ label: 'Full Schedule', to: '/programs' }} />
            <div className="card divide-y divide-gray-50">
              {todaysSchedule.length > 0 ? todaysSchedule.map((s) => (
                <div key={s.id} className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors">
                  <div className="text-right shrink-0 w-20">
                    <div className="text-sm font-semibold text-[#0B4D2B]">{s.start_time.slice(0,5)}</div>
                    <div className="text-xs text-gray-400">{s.end_time.slice(0,5)}</div>
                  </div>
                  <div className="w-1 h-10 bg-[#C9A227] rounded-full" />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-gray-900">{s.program_title}</div>
                    <div className="text-xs text-gray-400">with {s.presenter_name}</div>
                  </div>
                  {s.start_time <= new Date().toTimeString().slice(0,5) && s.end_time >= new Date().toTimeString().slice(0,5) && (
                    <span className="badge-red">On Air</span>
                  )}
                </div>
              )) : (
                <div className="p-8 text-center text-gray-400 text-sm">No programs scheduled for today.</div>
              )}
            </div>
          </div>
          <div>
            <SectionHeading title="Upcoming Events" action={{ label: 'All Events', to: '/events' }} />
            <div className="space-y-4">
              {upcomingEvents.map((event, i) => (
                <div key={event.id} className="card overflow-hidden">
                  <div className="h-24 bg-gray-100 overflow-hidden">
                    <img src={[IMAGES.community1, IMAGES.liberia1, IMAGES.community2][i % 3]} alt={event.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-4">
                    <h4 className="font-medium text-gray-900 text-sm leading-snug">{event.title}</h4>
                    <div className="flex items-center gap-1 text-xs text-gray-400 mt-1">
                      <CalendarDays className="w-3 h-3" />{event.location}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Latest Podcasts */}
      <section className="bg-[#F8F9FA] py-16">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading title="Latest Podcasts" subtitle="Catch up on our best shows" action={{ label: 'All Podcasts', to: '/podcast' }} />
          <div className="grid md:grid-cols-3 gap-5">
            {latestPodcasts.map((pod, i) => (
              <div key={pod.id} className="card overflow-hidden hover:shadow-md transition-shadow">
                <div className="h-40 bg-gray-100 overflow-hidden relative">
                  <img src={[IMAGES.podcast1, IMAGES.podcast2, IMAGES.podcast3][i % 3]} alt={pod.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                    <div className="w-14 h-14 rounded-full bg-[#C9A227] flex items-center justify-center">
                      <Headphones className="w-7 h-7 text-[#0B4D2B]" />
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <div className="text-xs text-gray-400 mb-1">Episode {pod.episode_number} · Season {pod.season_number}</div>
                  <h3 className="font-serif text-lg font-bold text-gray-900 mb-1">{pod.title}</h3>
                  <p className="text-sm text-gray-500 line-clamp-2 mb-3">{pod.description}</p>
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span>{pod.presenter_name}</span>
                    <span>{pod.downloads} downloads</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <SectionHeading title="Gallery" subtitle="Inside Radio Karn" action={{ label: 'View All', to: '/gallery' }} />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[IMAGES.stationHouse, IMAGES.radioStudio1, IMAGES.liberia1, IMAGES.radioPresenter1, IMAGES.community1, IMAGES.radioStudio2, IMAGES.liberia2, IMAGES.podcast1].map((img, i) => (
            <div key={i} className="relative aspect-square rounded-xl overflow-hidden bg-gray-100 group">
              <img src={img} alt="Gallery" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
            </div>
          ))}
        </div>
      </section>

      {/* Partners */}
      <section className="bg-[#F8F9FA] py-12 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-gray-400 mb-6">Our Partners</p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {['Ministry of Information','UNMIL','Internews','Liberia Media Center','USAID','UNICEF'].map((p) => (
              <div key={p} className="text-gray-400 font-serif text-lg font-bold hover:text-gray-600 transition-colors">{p}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="bg-[#0B4D2B] rounded-2xl p-8 md:p-12 text-center text-white">
          <h2 className="font-serif text-2xl md:text-3xl font-bold mb-2">Stay Connected</h2>
          <p className="text-white/70 mb-6 max-w-lg mx-auto">Subscribe to our newsletter for the latest news, program updates, and community announcements.</p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 bg-white border-0 focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
            />
            <button className="bg-[#C9A227] text-[#0B4D2B] px-6 py-3 rounded-lg font-semibold hover:bg-[#d4ab32] transition-colors flex items-center justify-center gap-1">
              Subscribe <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
