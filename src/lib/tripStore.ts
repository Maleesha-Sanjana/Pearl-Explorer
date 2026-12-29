import { INITIAL_TRIP_CART_ITEMS, TripCartBookingItem } from '@/data/landingData';

export interface AuthUser {
  name: string;
  email: string;
}

const AUTH_STORAGE_KEY = 'pearl_explorer_user';
const CART_STORAGE_KEY = 'pearl_explorer_cart';

export const AUTH_CHANGE_EVENT = 'pearl-auth-changed';
export const CART_CHANGE_EVENT = 'pearl-cart-changed';

export function getStoredAuthUser(): AuthUser | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AuthUser>;
    if (typeof parsed.email === 'string' && parsed.email.trim()) {
      return {
        name: typeof parsed.name === 'string' && parsed.name.trim() ? parsed.name : 'Traveler',
        email: parsed.email,
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function saveAuthUser(user: AuthUser): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
}

export function clearAuthUser(): void {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(AUTH_STORAGE_KEY);
  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
}

export function getStoredTripCart(): TripCartBookingItem[] {
  if (typeof window === 'undefined') return INITIAL_TRIP_CART_ITEMS;
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return INITIAL_TRIP_CART_ITEMS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as TripCartBookingItem[]) : INITIAL_TRIP_CART_ITEMS;
  } catch {
    return INITIAL_TRIP_CART_ITEMS;
  }
}

export function saveTripCart(items: TripCartBookingItem[]): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event(CART_CHANGE_EVENT));
}

export function toggleTripCartItem(item: TripCartBookingItem): TripCartBookingItem[] {
  const current = getStoredTripCart();
  const exists = current.some((entry) => entry.id === item.id);
  const next = exists ? current.filter((entry) => entry.id !== item.id) : [...current, item];
  saveTripCart(next);
  return next;
}

export function removeTripCartItem(id: string): TripCartBookingItem[] {
  const next = getStoredTripCart().filter((entry) => entry.id !== id);
  saveTripCart(next);
  return next;
}

export function restoreDefaultTripCart(): TripCartBookingItem[] {
  saveTripCart(INITIAL_TRIP_CART_ITEMS);
  return INITIAL_TRIP_CART_ITEMS;
}
