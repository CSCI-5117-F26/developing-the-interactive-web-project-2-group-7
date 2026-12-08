// Shared data shapes for Plan-it. Mirrors src/lib/template-data.ts
// One MongoDB document per event in the `events` collection; tool data is embedded

export type EventType =
	| 'Birthday'
	| 'Wedding'
	| 'Graduation'
	| 'Baby shower'
	| 'Thanksgiving'
	| 'Workshop'
	| 'Custom';

export type ToolKey = 'todo' | 'wishlist' | 'guests' | 'itinerary' | 'budget';

export interface Todo {
	id: number;
	task: string;
	due: string; // 'YYYY-MM-DD' or ''
	notes: string;
	done: boolean;
}

export interface WishlistItem {
	id: number;
	item: string;
	quantity: number;
	link: string;
	price: number;
	bought: boolean;
}

export interface Guest {
	id: number;
	name: string;
	phone: string;
	email: string;
	rsvp: 'Waiting' | 'Yes' | 'No';
}

export interface ItineraryItem {
	id: number;
	time: string; // 'HH:MM'
	title: string;
	description: string;
}

export interface Expense {
	id: number;
	name: string;
	amount: number;
	notes: string;
}

/** An event as stored in MongoDB (`_id` is an ObjectId; `id` below is its string form on the client). */
export interface PlanEvent {
	id: string;
	userId: string; // owner (better-auth user id)
	name: string;
	type: EventType;
	date: string; // 'YYYY-MM-DD'
	time: string; // 'HH:MM'
	location: string;
	description: string;
	tools: ToolKey[];
	todos: Todo[];
	wishlist: WishlistItem[];
	guests: Guest[];
	itinerary: ItineraryItem[];
	budget: { total: number; expenses: Expense[] };
	createdAt: Date;
}

/** Lightweight version - sent to list pages (Home, My Events, Calendar). */
export interface EventSummary {
	id: string;
	name: string;
	type: EventType;
	date: string;
	time: string;
	location: string;
	tasksDone: number;
	tasksTotal: number;
	nextTask: { task: string; due: string } | null;
}
