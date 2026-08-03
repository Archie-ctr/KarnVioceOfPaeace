import { useNews } from '@/lib/hooks';
import { AlertCircle } from 'lucide-react';

export default function NewsTicker() {
  const { items } = useNews();
  const breaking = items.filter((n) => n.is_breaking && n.status === 'published');

  if (breaking.length === 0) return null;

  return (
    <div className="bg-[#0B4D2B] text-white py-2.5 overflow-hidden border-y border-green-800">
      <div className="max-w-7xl mx-auto px-4 flex items-center gap-4">
        <div className="flex items-center gap-2 shrink-0">
          <AlertCircle className="w-4 h-4 text-[#C9A227]" />
          <span className="text-xs font-bold uppercase tracking-widest text-[#C9A227]">Breaking</span>
        </div>
        <div className="flex-1 overflow-hidden">
          <div className="ticker-animation text-sm">
            {breaking.map((n, i) => (
              <span key={n.id} className="inline-block">
                {n.title}
                {i < breaking.length - 1 && <span className="mx-6 text-[#C9A227]">•</span>}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
