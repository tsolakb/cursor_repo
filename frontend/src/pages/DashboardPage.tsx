import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api';
import type { Event } from '../types';

export function DashboardPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .get<Event[]>('/api/v1/events/mine')
      .then(setEvents)
      .catch((e) => setError(e instanceof Error ? e.message : 'Failed to load'))
      .finally(() => setLoading(false));
  }, []);

  async function handleDelete(id: string) {
    if (!confirm('Delete this event?')) return;
    await api.delete(`/api/v1/events/${id}`);
    setEvents((list) => list.filter((e) => e.id !== id));
  }

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-white">My events</h1>
        <Link
          to="/events/new"
          className="rounded-lg bg-rose-500 px-4 py-2 text-sm font-medium text-white hover:bg-rose-400"
        >
          New event
        </Link>
      </div>

      {loading && <p className="text-slate-400">Loading…</p>}
      {error && <p className="text-red-400">{error}</p>}

      {!loading && events.length === 0 && (
        <p className="text-slate-400">You have not posted any events yet.</p>
      )}

      <ul className="space-y-4">
        {events.map((event) => (
          <li
            key={event.id}
            className="flex gap-4 rounded-xl border border-slate-800 bg-slate-900/60 p-4"
          >
            <img
              src={event.bannerUrl}
              alt=""
              className="h-20 w-32 shrink-0 rounded-lg object-cover"
            />
            <div className="min-w-0 flex-1">
              <Link to={`/events/${event.id}`} className="font-semibold text-white hover:text-rose-300">
                {event.title}
              </Link>
              <p className="text-sm text-slate-400">
                {new Date(event.startsAt).toLocaleString()} · {event.city}
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-2 sm:flex-row sm:items-center">
              <Link
                to={`/events/${event.id}/edit`}
                className="rounded-lg border border-slate-600 px-3 py-1.5 text-sm hover:bg-slate-800"
              >
                Edit
              </Link>
              <button
                type="button"
                onClick={() => handleDelete(event.id)}
                className="rounded-lg border border-red-900/50 px-3 py-1.5 text-sm text-red-400 hover:bg-red-950/50"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
