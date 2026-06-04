import { useCallback, useEffect, useState } from 'react';
import { EventCard } from '../components/EventCard';
import { EventFilters } from '../components/EventFilters';
import { api } from '../lib/api';
import type { DanceStyle, EventPage } from '../types';

export function HomePage() {
  const [styles, setStyles] = useState<DanceStyle[]>([]);
  const [page, setPage] = useState<EventPage | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    api.get<DanceStyle[]>('/api/v1/dance-styles').then(setStyles).catch(() => {});
  }, []);

  const loadEvents = useCallback((params: URLSearchParams) => {
    setLoading(true);
    setError(null);
    const qs = params.toString();
    api
      .get<EventPage>(`/api/v1/events${qs ? `?${qs}` : ''}`)
      .then(setPage)
      .catch((e) => setError(e instanceof Error ? e.message : 'Failed to load events'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    loadEvents(new URLSearchParams(window.location.search));
  }, [loadEvents]);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Find social dance events</h1>
        <p className="mt-2 text-slate-400">Socials, classes, workshops, and festivals near you.</p>
      </div>

      <EventFilters
        styles={styles}
        onChange={(params) => {
          loadEvents(params);
        }}
      />

      {loading && <p className="text-slate-400">Loading events…</p>}
      {error && <p className="text-red-400">{error}</p>}

      {!loading && page && page.content.length === 0 && (
        <p className="rounded-xl border border-slate-800 bg-slate-900/50 p-8 text-center text-slate-400">
          No upcoming events match your filters.
        </p>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {page?.content.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}
