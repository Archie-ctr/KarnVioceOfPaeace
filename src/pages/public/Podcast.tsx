import { usePodcasts } from '@/lib/hooks';
import { Play, Download, User } from 'lucide-react';
import { IMAGES } from '@/lib/constants';

const podcastImages = [IMAGES.podcast1, IMAGES.podcast2, IMAGES.podcast3, IMAGES.podcast4];

export default function Podcast() {
  const { items, loading } = usePodcasts();

  return (
    <div>
      <section className="relative h-64 overflow-hidden">
        <img src={IMAGES.podcast1} alt="Podcasts" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B4D2B]/90 to-[#0B4D2B]/60 flex items-center">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-2">Podcasts</h1>
            <p className="text-lg text-white/70 max-w-2xl">Listen to our best shows on demand, anytime, anywhere.</p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12">
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => <div key={i} className="card p-6 h-64 animate-pulse bg-gray-50" />)}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((pod, i) => (
              <div key={pod.id} className="card overflow-hidden hover:shadow-md transition-shadow">
                <div className="relative h-48 bg-gray-100 overflow-hidden">
                  <img src={podcastImages[i % podcastImages.length]} alt={pod.title} className="w-full h-full object-cover" />
                  <button className="absolute inset-0 flex items-center justify-center bg-black/0 hover:bg-black/30 transition-colors group">
                    <div className="w-16 h-16 rounded-full bg-[#C9A227] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play className="w-8 h-8 text-[#0B4D2B] ml-1" fill="currentColor" />
                    </div>
                  </button>
                  {pod.video_url && (
                    <span className="absolute top-3 right-3 badge-gold">Video</span>
                  )}
                </div>
                <div className="p-5">
                  <div className="text-xs text-gray-400 mb-1">Episode {pod.episode_number} · Season {pod.season_number}</div>
                  <div className="badge-green mb-2">{pod.category}</div>
                  <h3 className="font-serif text-lg font-bold text-gray-900 mb-2">{pod.title}</h3>
                  <p className="text-sm text-gray-500 line-clamp-2 mb-4">{pod.description}</p>
                  <div className="flex items-center justify-between text-xs text-gray-400 pt-4 border-t border-gray-50">
                    <span className="flex items-center gap-1"><User className="w-3 h-3" />{pod.presenter_name}</span>
                    <span className="flex items-center gap-1"><Download className="w-3 h-3" />{pod.downloads}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
