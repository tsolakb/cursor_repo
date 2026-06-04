import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import type { Event } from '../types';

export function EventDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { user, isAuthenticated } = useAuth();
  const [event, setEvent] = useState<Event | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (!id) return;
    api
      .get<Event>(`/api/v1/events/${id}`)
      .then(setEvent)
      .catch((e) => setError(e instanceof Error ? e.message : 'Not found'));
  }, [id]);

  if (error) {
    return (
      <div className="text-center">
        <p className="text-red-400">{error}</p>
        <Link to="/" className="mt-4 inline-block text-rose-400 hover:underline">
          Back to events
        </Link>
      </div>
    );
  }

  if (!event) {
    return <p className="text-slate-400">Loading…</p>;
  }

  const isOwner = isAuthenticated && user?.id === event.posterId;

  return (
    <article>
      <div className="mb-8 aspect-[21/9] max-h-[420px] w-full overflow-hidden rounded-2xl bg-slate-800">
        <img
          src={imgError ? undefined : event.bannerUrl}
          alt={event.title}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-wide text-rose-400">{event.eventType}</p>
          <h1 className="mt-1 text-3xl font-bold text-white">{event.title}</h1>
          <p className="mt-2 text-slate-400">
            {new Date(event.startsAt).toLocaleString()}
            {event.endsAt && ` – ${new Date(event.endsAt).toLocaleString()}`}
          </p>
        </div>
        {isOwner && (
          <Link
            to={`/events/${event.id}/edit`}
            className="rounded-lg border border-slate-600 px-4 py-2 text-sm hover:bg-slate-800"
          >
            Edit
          </Link>
        )}
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {event.danceStyles.map((s) => (
          <span key={s.slug} className="rounded-full bg-slate-800 px-3 py-1 text-sm text-rose-200">
            {s.label}
          </span>
        ))}
      </div>

      <section className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h2 className="text-lg font-semibold text-white">About</h2>
          <p className="mt-2 whitespace-pre-wrap text-slate-300">{event.description}</p>
        </div>
        <aside className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
          <div>
            <h3 className="text-sm text-slate-500">Venue</h3>
            <p className="font-medium text-white">{event.venueName}</p>
            {event.address && <p className="text-sm text-slate-400">{event.address}</p>}
            <p className="text-sm text-slate-400">
              {event.city}, {event.country}
            </p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                [event.venueName, event.address, event.city, event.country].filter(Boolean).join(', '),
              )}`}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-block text-sm text-rose-400 hover:underline"
            >
              Open in Maps
            </a>
          </div>
          <div>
            <h3 className="text-sm text-slate-500">Organizer</h3>
            <p className="text-white">{event.posterName}</p>
          </div>
          <div>
            <h3 className="text-sm text-slate-500">Price</h3>
            <p className="text-amber-300">
              {event.price != null
                ? new Intl.NumberFormat(undefined, {
                    style: 'currency',
                    currency: event.currency,
                  }).format(event.price)
                : 'Free'}
            </p>
          </div>
          {event.externalUrl && (
            <a
              href={event.externalUrl}
              target="_blank"
              rel="noreferrer"
              className="block w-full rounded-lg bg-rose-500 py-2.5 text-center font-medium text-white hover:bg-rose-400"
            >
              Tickets / more info
            </a>
          )}
        </aside>
      </section>
    </article>
  );
}
