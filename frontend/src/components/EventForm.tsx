import { useState, type FormEvent, type ReactNode } from 'react';
import type { DanceStyle, Event, EventFormData, EventType } from '../types';
import { BannerUpload } from './BannerUpload';

const EVENT_TYPES: EventType[] = ['SOCIAL', 'CLASS', 'WORKSHOP', 'FESTIVAL', 'OTHER'];

function toLocalInput(iso: string | null | undefined): string {
  if (!iso) return '';
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function emptyForm(): EventFormData {
  return {
    title: '',
    description: '',
    startsAt: '',
    endsAt: '',
    venueName: '',
    address: '',
    city: '',
    country: '',
    eventType: 'SOCIAL',
    price: '',
    currency: 'USD',
    bannerUrl: '',
    externalUrl: '',
    styleSlugs: [],
  };
}

function fromEvent(event: Event): EventFormData {
  return {
    title: event.title,
    description: event.description,
    startsAt: toLocalInput(event.startsAt),
    endsAt: toLocalInput(event.endsAt),
    venueName: event.venueName,
    address: event.address ?? '',
    city: event.city,
    country: event.country,
    eventType: event.eventType,
    price: event.price != null ? String(event.price) : '',
    currency: event.currency,
    bannerUrl: event.bannerUrl,
    externalUrl: event.externalUrl ?? '',
    styleSlugs: event.danceStyles.map((s) => s.slug),
  };
}

interface Props {
  styles: DanceStyle[];
  initial?: Event;
  onSubmit: (data: EventFormData) => Promise<void>;
}

export function EventForm({ styles, initial, onSubmit }: Props) {
  const [form, setForm] = useState<EventFormData>(() => (initial ? fromEvent(initial) : emptyForm()));
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  function update<K extends keyof EventFormData>(key: K, value: EventFormData[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function toggleStyle(slug: string) {
    setForm((f) => ({
      ...f,
      styleSlugs: f.styleSlugs.includes(slug)
        ? f.styleSlugs.filter((s) => s !== slug)
        : [...f.styleSlugs, slug],
    }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!form.bannerUrl.trim()) {
      setError('Banner image is required');
      return;
    }
    if (!form.styleSlugs.length) {
      setError('Select at least one dance style');
      return;
    }
    setError(null);
    setSaving(true);
    try {
      await onSubmit(form);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save');
    } finally {
      setSaving(false);
    }
  }

  const field = (label: string, children: ReactNode, required = false) => (
    <label className="block text-sm">
      <span className="text-slate-400">
        {label}
        {required && <span className="text-rose-400"> *</span>}
      </span>
      <div className="mt-1">{children}</div>
    </label>
  );

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-2xl space-y-5">
      <BannerUpload bannerUrl={form.bannerUrl} onBannerUrlChange={(url) => update('bannerUrl', url)} />

      {field(
        'Title',
        <input
          required
          value={form.title}
          onChange={(e) => update('title', e.target.value)}
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
        />,
        true,
      )}

      {field(
        'Description',
        <textarea
          required
          rows={5}
          value={form.description}
          onChange={(e) => update('description', e.target.value)}
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
        />,
        true,
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {field(
          'Starts',
          <input
            type="datetime-local"
            required
            value={form.startsAt}
            onChange={(e) => update('startsAt', e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
          />,
          true,
        )}
        {field(
          'Ends',
          <input
            type="datetime-local"
            value={form.endsAt}
            onChange={(e) => update('endsAt', e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
          />,
        )}
      </div>

      {field(
        'Venue',
        <input
          required
          value={form.venueName}
          onChange={(e) => update('venueName', e.target.value)}
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
        />,
        true,
      )}

      {field(
        'Address',
        <input
          value={form.address}
          onChange={(e) => update('address', e.target.value)}
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
        />,
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {field(
          'City',
          <input
            required
            value={form.city}
            onChange={(e) => update('city', e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
          />,
          true,
        )}
        {field(
          'Country',
          <input
            required
            value={form.country}
            onChange={(e) => update('country', e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
          />,
          true,
        )}
      </div>

      {field(
        'Event type',
        <select
          value={form.eventType}
          onChange={(e) => update('eventType', e.target.value as EventType)}
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
        >
          {EVENT_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>,
        true,
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {field(
          'Price',
          <input
            type="number"
            min="0"
            step="0.01"
            value={form.price}
            onChange={(e) => update('price', e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
          />,
        )}
        {field(
          'Currency',
          <input
            maxLength={3}
            value={form.currency}
            onChange={(e) => update('currency', e.target.value.toUpperCase())}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
          />,
        )}
      </div>

      {field(
        'Ticket / info link',
        <input
          type="url"
          value={form.externalUrl}
          onChange={(e) => update('externalUrl', e.target.value)}
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
        />,
      )}

      <div>
        <p className="mb-2 text-sm text-slate-400">
          Dance styles <span className="text-rose-400">*</span>
        </p>
        <div className="flex flex-wrap gap-2">
          {styles.map((s) => (
            <button
              key={s.slug}
              type="button"
              onClick={() => toggleStyle(s.slug)}
              className={`rounded-full px-3 py-1 text-sm ${
                form.styleSlugs.includes(s.slug)
                  ? 'bg-rose-500 text-white'
                  : 'bg-slate-800 text-slate-300'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <button
        type="submit"
        disabled={saving}
        className="rounded-lg bg-rose-500 px-6 py-2.5 font-medium text-white hover:bg-rose-400 disabled:opacity-50"
      >
        {saving ? 'Saving…' : initial ? 'Update event' : 'Create event'}
      </button>
    </form>
  );
}
