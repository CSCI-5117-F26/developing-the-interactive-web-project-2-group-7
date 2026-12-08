import { eventIcon } from './event-icons';
import type { EventType, ToolKey } from './types';

// Choices in the Create Event form
export const EVENT_TYPES: { value: EventType; icon: string }[] = (
	['Birthday', 'Wedding', 'Graduation', 'Baby shower', 'Thanksgiving', 'Workshop', 'Custom'] as const
).map((value) => ({ value, icon: eventIcon(value) }));

// should decide on Inspo card
export const TOOLS: { value: ToolKey; label: string; icon: string }[] = [
	{ value: 'todo', label: 'To-do list', icon: 'fa-list-check' },
	{ value: 'wishlist', label: 'Wishlist', icon: 'fa-gift' },
	{ value: 'guests', label: 'Guest list', icon: 'fa-user-group' },
	{ value: 'itinerary', label: 'Itinerary', icon: 'fa-clock' },
	{ value: 'budget', label: 'Budget tracker', icon: 'fa-wallet' }
];
