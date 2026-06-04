import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { DanceStyle, EventType } from '../types';

const EVENT_TYPES: { value: EventType | ''; label: string }[] = [
  { value: '', label: 'All types' },
  { value: 'SOCIAL', label: 'Social' },
  { value: 'CLASS', label: 'Class' },
  { value: 'WORKSHOP', label: 'Workshop' },
  { value: 'FESTIVAL', label: 'Festival' },
  { value: 'OTHER', label: 'Other' },
];

interface Props {
  styles: DanceStyle[];
  onChange: (params: URLSearchParams) => void;
}

export function EventFilters({ styles, onChange }: Props) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [city, setCity] = useState(searchParams.get('city') ?? '');
  const [type, setType] = useState(searchParams.get('type') ?? '');
  const [from, setFrom] = useState(searchParams.get('from') ?? '');
  const [to, setTo] = useState(searchParams.get('to') ?? '');
  const selectedStyles = searchParams.get('styles')?.split(',').filter(Boolean) ?? [];

  function apply() {
    const next = new URLSearchParams();
    if (city.trim()) next.set('city', city.trim());
    if (type) next.set('type', type);
    if (from) next.set('from', new Date(from).toISOString());
    if (to) next.set('to', new Date(to).toISOString());
    if (selectedStyles.length) next.set('styles', selectedStyles.join(','));
    setSearchParams(next);
    onChange(next);
  }

  function toggleStyle(slug: string) {
    const next = new URLSearchParams(searchParams);
    const current = new Set(selectedStyles);
    if (current.has(slug)) current.delete(slug);
    else current.add(slug);
    if (current.size) next.set('styles', [...current].join(','));
    else next.delete('styles');
    setSearchParams(next);
    onChange(next);
  }

  return (
    <div className="mb-8 space-y-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className="block text-sm">
          <span className="text-slate-400">City</span>
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
            placeholder="Amsterdam"
          />
        </label>
        <label className="block text-sm">
          <span className="text-slate-400">Type</span>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
          >
            {EVENT_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          <span className="text-slate-400">From</span>
          <input
            type="datetime-local"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
          />
        </label>
        <label className="block text-sm">
          <span className="text-slate-400">To</span>
          <input
            type="datetime-local"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
          />
        </label>
      </div>
      <div>
        <p className="mb-2 text-sm text-slate-400">Dance styles</p>
        <div className="flex flex-wrap gap-2">
          {styles.map((s) => (
            <button
              key={s.slug}
              type="button"
              onClick={() => toggleStyle(s.slug)}
              className={`rounded-full px-3 py-1 text-sm transition ${
                selectedStyles.includes(s.slug)
                  ? 'bg-rose-500 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={apply}
        className="rounded-lg bg-rose-500 px-5 py-2 text-sm font-medium text-white hover:bg-rose-400"
      >
        Apply filters
      </button>
    </div>
  );
}
