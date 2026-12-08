import { useMemo, useState } from 'react';
import { Clock, MapPin, Mail, Globe, Loader2, RotateCw, Search } from 'lucide-react';
import type { Category, SupportResource } from '../lib/types';
import { CATEGORIES, CATEGORY_STYLES } from '../lib/types';

interface Props {
  resources: SupportResource[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
}

export default function ResourceDirectory({ resources, loading, error, onRetry }: Props) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category | 'all'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return resources.filter((r) => {
      if (category !== 'all' && r.category !== category) return false;
      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [resources, query, category]);

  return (
    <div>
      <h2 className="text-2xl font-semibold tracking-tight mb-1">Campus support directory</h2>
      <p className="text-slate-600 text-sm mb-6">
        Every service below is stored in the app's database and searchable in real time.
      </p>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" aria-hidden />
          <input
            type="search"
            aria-label="Search resources"
            placeholder="Search by name, topic, or keyword (e.g. tutoring, food, wifi)…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter by category">
          <button
            onClick={() => setCategory('all')}
            className={`px-3 py-2 rounded-lg text-sm font-medium border whitespace-nowrap transition-colors ${
              category === 'all'
                ? 'bg-teal-700 text-white border-teal-700'
                : 'bg-white text-slate-600 border-slate-300 hover:border-teal-400'
            }`}
          >
            All
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.value}
              onClick={() => setCategory(c.value)}
              className={`px-3 py-2 rounded-lg text-sm font-medium border whitespace-nowrap transition-colors ${
                category === c.value
                  ? 'bg-teal-700 text-white border-teal-700'
                  : 'bg-white text-slate-600 border-slate-300 hover:border-teal-400'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20 text-slate-500 text-sm gap-2">
          <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
          Loading resources…
        </div>
      ) : error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
          <p className="text-sm text-red-800">{error}</p>
          <button
            onClick={onRetry}
            className="mt-3 inline-flex items-center gap-2 rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800"
          >
            <RotateCw className="h-4 w-4" aria-hidden />
            Try again
          </button>
        </div>
      ) : filtered.length === 0 ? (
        <p className="text-sm text-slate-500 py-12 text-center">
          No resources match "{query}". Try a different keyword or clear the category filter.
        </p>
      ) : (
        <ul className="grid sm:grid-cols-2 gap-4">
          {filtered.map((r) => {
            const style = CATEGORY_STYLES[r.category];
            return (
              <li
                key={r.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className={`h-2 w-2 rounded-full ${style.dot}`} aria-hidden />
                  <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${style.chip}`}>
                    {style.label}
                  </span>
                </div>
                <h3 className="font-semibold text-slate-900">{r.title}</h3>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed flex-1">{r.description}</p>
                <dl className="mt-4 space-y-1.5 text-sm text-slate-600">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-slate-400 shrink-0" aria-hidden />
                    <dd>{r.location}</dd>
                  </div>
                  {r.hours && (
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-slate-400 shrink-0" aria-hidden />
                      <dd>{r.hours}</dd>
                    </div>
                  )}
                  {r.contact && (
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-slate-400 shrink-0" aria-hidden />
                      <dd className="truncate">{r.contact}</dd>
                    </div>
                  )}
                  {r.url && (
                    <div className="flex items-center gap-2">
                      <Globe className="h-4 w-4 text-slate-400 shrink-0" aria-hidden />
                      <dd className="truncate">{r.url}</dd>
                    </div>
                  )}
                </dl>
                {r.tags.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {r.tags.map((t) => (
                      <span key={t} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
