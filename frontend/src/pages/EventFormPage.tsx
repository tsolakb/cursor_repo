import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { EventForm } from '../components/EventForm';
import { api } from '../lib/api';
import type { DanceStyle, Event, EventFormData } from '../types';

function toPayload(form: EventFormData) {
  return {
    title: form.title,
    description: form.description,
    startsAt: new Date(form.startsAt).toISOString(),
    endsAt: form.endsAt ? new Date(form.endsAt).toISOString() : null,
    venueName: form.venueName,
    address: form.address || null,
    city: form.city,
    country: form.country,
    eventType: form.eventType,
    price: form.price ? Number(form.price) : null,
    currency: form.currency || 'USD',
    bannerUrl: form.bannerUrl,
    externalUrl: form.externalUrl || null,
    styleSlugs: form.styleSlugs,
  };
}

export function EventFormPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const [styles, setStyles] = useState<DanceStyle[]>([]);
  const [event, setEvent] = useState<Event | null>(null);

  useEffect(() => {
    api.get<DanceStyle[]>('/api/v1/dance-styles').then(setStyles);
  }, []);

  useEffect(() => {
    if (!id) return;
    api.get<Event>(`/api/v1/events/${id}`).then(setEvent);
  }, [id]);

  async function handleSubmit(form: EventFormData) {
    const body = toPayload(form);
    if (isEdit && id) {
      const updated = await api.put<Event>(`/api/v1/events/${id}`, body);
      navigate(`/events/${updated.id}`);
    } else {
      const created = await api.post<Event>('/api/v1/events', body);
      navigate(`/events/${created.id}`);
    }
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-white">{isEdit ? 'Edit event' : 'Post new event'}</h1>
      {isEdit && !event ? (
        <p className="text-slate-400">Loading…</p>
      ) : (
        <EventForm styles={styles} initial={event ?? undefined} onSubmit={handleSubmit} />
      )}
    </div>
  );
}
