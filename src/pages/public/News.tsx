import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useNews } from '@/lib/hooks';
import { User, Calendar, Search, Play } from 'lucide-react';
import { NEWS_IMAGES } from '@/lib/constants';

export default function News() {
  const { items, loading } = useNews();
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  const published = items.filter((n) => n.status === 'published');
  const categories = ['All', ...Array.from(new Set(published.map((n) => n.category).filter(Boolean) as string[]))];
  const filtered = published.filter((n) => {
    const matchCat = category === 'All' || n.category === category;
    const matchSearch = !search || n.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const formatDate = (d: string) => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const getImage = (i: number) => NEWS_IMAGES[i % NEWS_IMAGES.length];

  return (
    <div>
      <section className="bg-gradient-to-br from-[#0B4D2B] to-[#083d22] text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">News</h1>
          <p className="text-lg text-white/70 max-w-2xl">The latest stories from Nimba County and across Liberia.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search news..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  category === cat ? 'bg-[#0B4D2B] text-white' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => <div key={i} className="card p-6 h-72 animate-pulse bg-gray-50" />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400">No articles found.</div>
        ) : (
          <>
            {/* Featured article - large */}
            {filtered[0] && (
              <Link to={`/news/${filtered[0].slug || filtered[0].id}`} className="group block mb-8">
                <div className="grid lg:grid-cols-2 gap-6">
                  <div className="relative h-72 lg:h-96 rounded-xl overflow-hidden bg-gray-100">
                    <img src={getImage(0)} alt={filtered[0].title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    {filtered[0].video_url && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 rounded-full bg-[#C9A227]/90 flex items-center justify-center">
                          <Play className="w-8 h-8 text-[#0B4D2B] ml-1" fill="currentColor" />
                        </div>
                      </div>
                    )}
                    {filtered[0].is_breaking && <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-semibold">Breaking</div>}
                  </div>
                  <div className="flex flex-col justify-center">
                    <div className="badge-gold mb-3">{filtered[0].category}</div>
                    <h2 className="font-serif text-3xl font-bold text-gray-900 group-hover:text-[#0B4D2B] transition-colors mb-3">{filtered[0].title}</h2>
                    <p className="text-gray-600 leading-relaxed mb-4">{filtered[0].excerpt}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      <span className="flex items-center gap-1"><User className="w-4 h-4" />{filtered[0].author_name}</span>
                      <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{formatDate(filtered[0].published_at || filtered[0].created_at)}</span>
                    </div>
                  </div>
                </div>
              </Link>
            )}

            {/* Grid of remaining articles */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.slice(1).map((article, i) => (
                <Link key={article.id} to={`/news/${article.slug || article.id}`} className="card overflow-hidden group hover:shadow-md transition-shadow">
                  <div className="relative h-48 bg-gray-100 overflow-hidden">
                    <img src={getImage(i + 2)} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    {article.video_url && (
                      <div className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-[#C9A227]/90 flex items-center justify-center">
                        <Play className="w-5 h-5 text-[#0B4D2B] ml-0.5" fill="currentColor" />
                      </div>
                    )}
                    {article.is_breaking && <div className="absolute top-3 left-3 bg-red-600 text-white px-2.5 py-0.5 rounded-full text-xs font-semibold">Breaking</div>}
                  </div>
                  <div className="p-5">
                    <div className="badge-green mb-2">{article.category}</div>
                    <h3 className="font-serif text-lg font-bold text-gray-900 group-hover:text-[#0B4D2B] transition-colors leading-snug mb-2">{article.title}</h3>
                    <p className="text-sm text-gray-500 line-clamp-2 mb-3">{article.excerpt}</p>
                    <div className="flex items-center gap-3 text-xs text-gray-400">
                      <span className="flex items-center gap-1"><User className="w-3 h-3" />{article.author_name}</span>
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{formatDate(article.published_at || article.created_at)}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
