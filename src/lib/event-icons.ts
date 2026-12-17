import type { EventType } from './types';

// Font Awesome (free, solid) icon per event template, used as the event's thumbnail
const ICONS: Record<EventType, string> = {
	Birthday: 'fa-cake-candles',
	Wedding: 'fa-ring',
	Graduation: 'fa-graduation-cap',
	'Baby shower': 'fa-baby',
	Thanksgiving: 'fa-drumstick-bite',
	Workshop: 'fa-screwdriver-wrench',
	Custom: 'fa-star'
};

export function eventIcon(type: string): string {
	return ICONS[type as EventType] ?? 'fa-calendar-day';
}
