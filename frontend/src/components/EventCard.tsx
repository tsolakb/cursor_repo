import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Event } from '../types';

const PLACEHOLDER =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" fill="%231e293b"><rect width="100%" height="100%"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%2394a3b8" font-family="sans-serif" font-size="24">No image</text></svg>',
  );

function formatDate(iso: string) {
  return new Date(iso).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

function formatPrice(price: number | null, currency: string) {
  if (price == null) return 'Free';
  return new Intl.NumberFormat(undefined, { style: 'currency', currency }).format(price);
}

export function EventCard({ event }: { event: Event }) {
  const [imgError, setImgError] = useState(false);
  const src = imgError ? PLACEHOLDER : event.bannerUrl;

  return (
    <Link
      to={`/events/${event.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-lg transition hover:border-rose-500/40 hover:shadow-rose-900/20"
    >
      <div className="aspect-video w-full overflow-hidden bg-slate-800">
        <img
          src={src}
          alt={event.title}
          loading="lazy"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h2 className="text-lg font-semibold text-white group-hover:text-rose-300">{event.title}</h2>
        <p className="text-sm text-slate-400">{formatDate(event.startsAt)}</p>
        <p className="text-sm text-slate-300">
          {event.city}, {event.country} · {event.venueName}
        </p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {event.danceStyles.map((s) => (
            <span
              key={s.slug}
              className="rounded-full bg-slate-800 px-2.5 py-0.5 text-xs text-rose-200"
            >
              {s.label}
            </span>
          ))}
        </div>
        <p className="text-sm font-medium text-amber-300">{formatPrice(event.price, event.currency)}</p>
      </div>
    </Link>
  );
}
