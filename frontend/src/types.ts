export type EventType = 'SOCIAL' | 'CLASS' | 'WORKSHOP' | 'FESTIVAL' | 'OTHER';

export interface DanceStyle {
  id: number;
  slug: string;
  label: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  startsAt: string;
  endsAt: string | null;
  venueName: string;
  address: string | null;
  city: string;
  country: string;
  eventType: EventType;
  price: number | null;
  currency: string;
  bannerUrl: string;
  externalUrl: string | null;
  posterId: string;
  posterName: string;
  danceStyles: DanceStyle[];
  createdAt: string;
  updatedAt: string;
}

export interface EventPage {
  content: Event[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface EventFormData {
  title: string;
  description: string;
  startsAt: string;
  endsAt: string;
  venueName: string;
  address: string;
  city: string;
  country: string;
  eventType: EventType;
  price: string;
  currency: string;
  bannerUrl: string;
  externalUrl: string;
  styleSlugs: string[];
}
