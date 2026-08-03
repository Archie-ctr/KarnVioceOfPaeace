import { useParams, Link } from 'react-router-dom';
import { useNews } from '@/lib/hooks';
import { User, Calendar, ArrowLeft, Share2, Play, Eye } from 'lucide-react';
import { NEWS_IMAGES } from '@/lib/constants';
import NewsComments from '@/components/NewsComments';

export default function NewsArticle() {
  const { slug } = useParams();
  const { items, loading } = useNews();
  const articleIndex = items.findIndex((n) => (n.slug || n.id) === slug);
  const article = items[articleIndex];

  if (loading) return <div className="max-w-3xl mx-auto px-4 py-20 text-center text-gray-400">Loading...</div>;
  if (!article) return (
    <div className="max-w-3xl mx-auto px-4 py-20 text-center">
      <h1 className="font-serif text-2xl font-bold text-gray-900 mb-2">Article Not Found</h1>
      <Link to="/news" className="text-[#0B4D2B] hover:underline">Back to News</Link>
    </div>
  );

  const formatDate = (d: string) => new Date(d).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  const image = NEWS_IMAGES[articleIndex >= 0 ? articleIndex % NEWS_IMAGES.length : 0];
  const related = items
    .filter((n) => n.id !== article.id && n.status === 'published' && n.category === article.category)
    .slice(0, 3);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: article.title, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <div>
      {/* Article */}
      <article className="max-w-3xl mx-auto px-4 py-8">
        <Link to="/news" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-[#0B4D2B] mb-5 -ml-1 py-1">
          <ArrowLeft className="w-4 h-4" /> Back to News
        </Link>

        <div className="flex flex-wrap gap-2 mb-3">
          {article.is_breaking && <span className="badge-red">Breaking News</span>}
          <span className="badge-green">{article.category}</span>
        </div>

        <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">{article.title}</h1>

        {/* Meta */}
        <div className="flex items-center justify-between mb-6 pb-5 border-b border-gray-100">
          <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#0B4D2B] text-white flex items-center justify-center text-xs font-bold">
                {(article.author_name || 'UK').split(' ').map(n => n[0]).join('').slice(0,2)}
              </div>
              <span className="font-medium text-gray-700">{article.author_name}</span>
            </div>
            <span className="text-gray-300">·</span>
            <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{formatDate(article.published_at || article.created_at)}</span>
            <span className="text-gray-300 hidden sm:inline">·</span>
            <span className="hidden sm:flex items-center gap-1"><Eye className="w-3.5 h-3.5" />{article.views} views</span>
          </div>
          <button onClick={handleShare} className="p-2 rounded-lg hover:bg-gray-50 text-gray-500 hover:text-[#0B4D2B] transition-colors">
            <Share2 className="w-4 h-4" />
          </button>
        </div>

        {/* Media */}
        {article.video_url ? (
          <div className="rounded-xl overflow-hidden mb-6">
            <video controls className="w-full max-h-[450px] bg-black">
              <source src={article.video_url} />
            </video>
          </div>
        ) : (
          <div className="rounded-xl overflow-hidden mb-6">
            <img src={image} alt={article.title} className="w-full max-h-[450px] object-cover" />
          </div>
        )}

        {/* Content */}
        <div className="space-y-4">
          {article.excerpt && (
            <p className="text-lg text-gray-700 leading-relaxed font-medium border-l-4 border-[#C9A227] pl-4 italic">{article.excerpt}</p>
          )}
          {article.content?.split('\n').filter(Boolean).map((para, i) => (
            <p key={i} className="text-gray-600 leading-relaxed">{para}</p>
          ))}
          <p className="text-gray-600 leading-relaxed">
            Radio Karn Voice of Peace 102.5 FM continues to follow this developing story. For more information and updates, stay tuned to 102.5 FM or visit our website regularly.
          </p>
        </div>
      </article>

      {/* Comments Section */}
      <div className="max-w-3xl mx-auto px-4 pb-12">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <h3 className="font-serif text-xl font-bold text-gray-900 mb-1">
            Radio Karn Voice of Peace 102.5 FM
          </h3>
          <p className="text-xs text-gray-400 mb-4">
            By: {article.author_name} · {new Date(article.published_at || article.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </p>
          <NewsComments articleId={article.id} articleTitle={article.title} />
        </div>
      </div>

      {/* Related News */}
      {related.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 py-10 border-t border-gray-100">
          <h2 className="font-serif text-2xl font-bold text-gray-900 mb-5">Related Stories</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {related.map((rel, i) => (
              <Link key={rel.id} to={`/news/${rel.slug || rel.id}`} className="card overflow-hidden group hover:shadow-md transition-shadow">
                <div className="relative h-40 bg-gray-100 overflow-hidden">
                  <img
                    src={NEWS_IMAGES[(articleIndex + i + 1) % NEWS_IMAGES.length]}
                    alt={rel.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {rel.video_url && (
                    <div className="absolute bottom-2 right-2 w-8 h-8 rounded-full bg-[#C9A227]/90 flex items-center justify-center">
                      <Play className="w-4 h-4 text-[#0B4D2B] ml-0.5" fill="currentColor" />
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <div className="badge-green mb-2 text-xs">{rel.category}</div>
                  <h3 className="font-serif text-base font-bold text-gray-900 group-hover:text-[#0B4D2B] transition-colors leading-snug line-clamp-2">{rel.title}</h3>
                  <p className="text-xs text-gray-400 mt-2">{rel.author_name}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
