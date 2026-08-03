import { useState } from 'react';
import PageHeader from '@/components/admin/PageHeader';
import { useNews } from '@/lib/hooks';
import { supabase } from '@/lib/supabase';
import { Plus, Edit, Trash2, Star, AlertCircle, X, Video, Upload } from 'lucide-react';

export default function AdminNews() {
  const { items, loading } = useNews();
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState({ title: '', excerpt: '', content: '', category: 'Local News', author_name: '', status: 'draft', is_featured: false, is_breaking: false, video_url: '' });

  const openNew = () => { setEditing(null); setForm({ title: '', excerpt: '', content: '', category: 'Local News', author_name: '', status: 'draft', is_featured: false, is_breaking: false, video_url: '' }); setShowModal(true); };
  const openEdit = (article: any) => { setEditing(article); setForm({ title: article.title, excerpt: article.excerpt || '', content: article.content || '', category: article.category || 'Local News', author_name: article.author_name || '', status: article.status, is_featured: article.is_featured, is_breaking: article.is_breaking, video_url: article.video_url || '' }); setShowModal(true); };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const slug = form.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    if (editing) {
      await supabase.from('news_articles').update({ ...form, slug, updated_at: new Date().toISOString() }).eq('id', editing.id);
    } else {
      await supabase.from('news_articles').insert({ ...form, slug, published_at: form.status === 'published' ? new Date().toISOString() : null });
    }
    setShowModal(false);
    window.location.reload();
  };

  const del = async (id: string) => {
    if (!confirm('Delete this article?')) return;
    await supabase.from('news_articles').delete().eq('id', id);
    window.location.reload();
  };

  const toggleBreaking = async (article: any) => {
    await supabase.from('news_articles').update({ is_breaking: !article.is_breaking }).eq('id', article.id);
    window.location.reload();
  };

  const toggleFeatured = async (article: any) => {
    await supabase.from('news_articles').update({ is_featured: !article.is_featured }).eq('id', article.id);
    window.location.reload();
  };

  return (
    <div>
      <PageHeader title="News Management" subtitle="Create, edit, and publish articles" action={
        <button onClick={openNew} className="flex items-center gap-2 bg-[#0B4D2B] text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-[#0d5c33] transition-colors">
          <Plus className="w-4 h-4" /> New Article
        </button>
      } />

      <div className="card table-wrapper overflow-hidden">
        <table className="data-table">
          <thead>
            <tr>
              <th className="px-6 pt-4">Title</th>
              <th>Category</th>
              <th>Author</th>
              <th>Status</th>
              <th>Flags</th>
              <th>Media</th>
              <th>Views</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={8} className="px-6 py-8 text-center text-gray-400">Loading...</td></tr>
            ) : items.length === 0 ? (
              <tr><td colSpan={8} className="px-6 py-8 text-center text-gray-400">No articles found.</td></tr>
            ) : items.map((article) => (
              <tr key={article.id} className="px-6">
                <td className="px-6">
                  <div className="font-medium text-gray-900 max-w-xs truncate">{article.title}</div>
                </td>
                <td><span className="badge-green">{article.category}</span></td>
                <td className="text-gray-600">{article.author_name}</td>
                <td>
                  <span className={article.status === 'published' ? 'badge-green' : article.status === 'draft' ? 'badge-gray' : 'badge-gray'}>
                    {article.status}
                  </span>
                </td>
                <td>
                  <div className="flex gap-1">
                    <button onClick={() => toggleBreaking(article)} className={`p-1 rounded ${article.is_breaking ? 'text-red-500' : 'text-gray-300 hover:text-red-400'}`} title="Breaking">
                      <AlertCircle className="w-4 h-4" />
                    </button>
                    <button onClick={() => toggleFeatured(article)} className={`p-1 rounded ${article.is_featured ? 'text-[#C9A227]' : 'text-gray-300 hover:text-[#C9A227]'}`} title="Featured">
                      <Star className="w-4 h-4" fill={article.is_featured ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                </td>
                <td>{article.video_url ? <span className="flex items-center gap-1 text-blue-500"><Video className="w-3.5 h-3.5" /> Video</span> : <span className="text-gray-300 text-xs">Text</span>}</td>
                <td className="text-gray-600">{article.views}</td>
                <td>
                  <div className="flex gap-1">
                    <button onClick={() => openEdit(article)} className="p-1.5 text-gray-400 hover:text-[#0B4D2B]"><Edit className="w-4 h-4" /></button>
                    <button onClick={() => del(article.id)} className="p-1.5 text-gray-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="font-serif text-xl font-bold text-gray-900">{editing ? 'Edit Article' : 'New Article'}</h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={save} className="p-6 space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Title</label>
                <input type="text" required value={form.title} onChange={(e) => setForm({...form, title: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">Category</label>
                  <select value={form.category} onChange={(e) => setForm({...form, category: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm">
                    {['Local News','National News','Sports','Health','Education','Agriculture','Station News','Community','Business'].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">Author</label>
                  <input type="text" value={form.author_name} onChange={(e) => setForm({...form, author_name: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Excerpt</label>
                <textarea rows={2} value={form.excerpt} onChange={(e) => setForm({...form, excerpt: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Content</label>
                <textarea rows={6} required value={form.content} onChange={(e) => setForm({...form, content: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block flex items-center gap-1.5"><Video className="w-4 h-4 text-gray-400" /> Video URL (optional)</label>
                <input type="url" placeholder="https://...mp4" value={form.video_url} onChange={(e) => setForm({...form, video_url: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm" />
                <p className="text-xs text-gray-400 mt-1">Paste a direct video link to embed a video player in the article</p>
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">Status</label>
                  <select value={form.status} onChange={(e) => setForm({...form, status: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] text-sm">
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
                <label className="flex items-center gap-2 text-sm text-gray-600 self-end pb-2.5">
                  <input type="checkbox" checked={form.is_featured} onChange={(e) => setForm({...form, is_featured: e.target.checked})} className="accent-[#0B4D2B]" /> Featured
                </label>
                <label className="flex items-center gap-2 text-sm text-gray-600 self-end pb-2.5">
                  <input type="checkbox" checked={form.is_breaking} onChange={(e) => setForm({...form, is_breaking: e.target.checked})} className="accent-[#0B4D2B]" /> Breaking
                </label>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" className="flex-1 bg-[#0B4D2B] text-white py-2.5 rounded-lg font-medium hover:bg-[#0d5c33] transition-colors">{editing ? 'Update' : 'Publish'}</button>
                <button type="button" onClick={() => setShowModal(false)} className="px-6 py-2.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
