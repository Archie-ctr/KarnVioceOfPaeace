interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  action?: { label: string; to: string };
  onAction?: () => void;
}

import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function SectionHeading({ title, subtitle, action }: SectionHeadingProps) {
  return (
    <div className="flex items-end justify-between mb-6">
      <div>
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-gray-900">{title}</h2>
        {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
      </div>
      {action && (
        <Link
          to={action.to}
          className="flex items-center gap-1 text-sm font-medium text-[#0B4D2B] hover:text-[#0d5c33] transition-colors shrink-0"
        >
          {action.label}
          <ArrowRight className="w-4 h-4" />
        </Link>
      )}
    </div>
  );
}
