import type { ObjectId } from 'mongodb';
import { db } from './mongo.server';
import type { EventSummary, PlanEvent, Todo } from './types';

type EventDoc = Omit<PlanEvent, 'id'> & { _id?: ObjectId };
type StoredEvent = EventDoc & { _id: ObjectId };

export const eventsCollection = db.collection<EventDoc>('events');

const SUMMARY_FIELDS = { name: 1, type: 1, date: 1, time: 1, location: 1, todos: 1 } as const;

// Earliest due date first; tasks with no due date go last
const byDue = (a: { due: string }, b: { due: string }) =>
	(a.due || '9999').localeCompare(b.due || '9999');

export function summarize(doc: StoredEvent): EventSummary {
	const todos: Todo[] = doc.todos ?? [];
	const open = todos.filter((t) => !t.done).sort(byDue);

	return {
		id: doc._id.toHexString(),
		name: doc.name,
		type: doc.type,
		date: doc.date,
		time: doc.time,
		location: doc.location,
		tasksDone: todos.length - open.length,
		tasksTotal: todos.length,
		nextTask: open[0] ? { id: open[0].id, task: open[0].task, due: open[0].due } : null
	};
}

function findUserEvents(userId: string) {
	return eventsCollection
		.find({ $or: [{ userId: userId }, { collaborators: userId }] }, { projection: SUMMARY_FIELDS })
		.sort({ date: 1, time: 1 })
		.toArray() as Promise<StoredEvent[]>;
}

// All of a user's events 
export async function getEventSummaries(userId: string): Promise<EventSummary[]> {
	return (await findUserEvents(userId)).map(summarize);
}