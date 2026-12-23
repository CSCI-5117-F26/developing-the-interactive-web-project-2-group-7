import type { ToolKey } from "#lib/types.js";

export const sampleEvent = {
	id: 'alex-birthday',
	name: "Alex's birthday party",
	type: 'Birthday',
	date: '2026-11-29',
	time: '21:00',
	location: 'Coffman Memorial Union',
	description: 'Surprise party with dinner and cake.',
	tools: ['todo', 'wishlist', 'guests', 'itinerary', 'budget'],
	todos: [
		{ id: 1, task: 'Decorate living room', due: '2026-11-19', notes: '', done: false },
		{
			id: 2,
			task: 'Order birthday cake',
			due: '2026-11-20',
			notes: 'Chocolate, 8 inch',
			done: true
		},
		{ id: 3, task: 'Prepare decorations', due: '2026-11-21', notes: '', done: true },
		{ id: 4, task: 'Order balloons', due: '2026-11-22', notes: '', done: false }
	],
	wishlist: [
		{ id: 1, item: 'Cups', quantity: 30, link: '', price: 15, bought: false },
		{ id: 2, item: 'Cutlery', quantity: 20, link: '', price: 5, bought: true }
	],
	guests: [
		{ id: 1, name: 'Jane Doe', phone: '(123) 456 789', email: 'jane@gmail.com', rsvp: 'Waiting' },
		{ id: 2, name: 'Jordan Lee', phone: '', email: 'jordan@gmail.com', rsvp: 'Yes' },
		{ id: 3, name: 'Priya Shah', phone: '', email: '', rsvp: 'No' }
	],
	itinerary: [
		{ id: 1, time: '18:00', title: 'Friends arrive', description: '' },
		{ id: 2, time: '19:00', title: 'Cake cutting', description: '' },
		{ id: 3, time: '20:00', title: 'Dinner', description: 'Pizza and salad' }
	],
	budget: {
		total: 500,
		expenses: [
			{ id: 1, name: 'Decorations', amount: 75, notes: '' },
			{ id: 2, name: 'Food', amount: 105, notes: '' },
			{ id: 3, name: 'Gift', amount: 20, notes: '' }
		]
	}
};

export function starterTodos(type: string, tools: string[]) {
    if (tools.includes("todo") === false) {
        return [];
    }

    if (type === "Birthday") {
        return [
            { id: 1, task: "Send invites", due: "", notes: "", done: false },
            { id: 2, task: "Order the cake", due: "", notes: "", done: false },
            { id: 3, task: "Buy decorations", due: "", notes: "", done: false },
            { id: 4, task: "Plan food and drinks", due: "", notes: "", done: false },
            { id: 5, task: "Get a gift", due: "", notes: "", done: false },
        ];
    }

    if (type === "Wedding") {
        return [
            { id: 1, task: "Book the venue", due: "", notes: "", done: false },
            { id: 2, task: "Send save-the-dates", due: "", notes: "", done: false },
            { id: 3, task: "Book a photographer", due: "", notes: "", done: false },
            { id: 4, task: "Choose the menu", due: "", notes: "", done: false },
            { id: 5, task: "Order flowers", due: "", notes: "", done: false },
        ];
    }

    if (type === "Graduation") {
        return [
            { id: 1, task: "Send invites", due: "", notes: "", done: false },
            { id: 2, task: "Book the venue", due: "", notes: "", done: false },
            { id: 3, task: "Order a cake", due: "", notes: "", done: false },
            { id: 4, task: "Plan food and drinks", due: "", notes: "", done: false },
            { id: 5, task: "Make a photo slideshow", due: "", notes: "", done: false },
        ];
    }

    if (type === "Baby shower") {
        return [
            { id: 1, task: "Send invites", due: "", notes: "", done: false },
            { id: 2, task: "Set up a gift registry", due: "", notes: "", done: false },
            { id: 3, task: "Plan games", due: "", notes: "", done: false },
            { id: 4, task: "Order a cake", due: "", notes: "", done: false },
            { id: 5, task: "Buy decorations", due: "", notes: "", done: false },
        ];
    }

    if (type === "Thanksgiving") {
        return [
            { id: 1, task: "Make the guest list", due: "", notes: "", done: false },
            { id: 2, task: "Plan the menu", due: "", notes: "", done: false },
            { id: 3, task: "Order the turkey", due: "", notes: "", done: false },
            { id: 4, task: "Buy groceries", due: "", notes: "", done: false },
            { id: 5, task: "Set the table", due: "", notes: "", done: false },
        ];
    }

    if (type === "Workshop") {
        return [
            { id: 1, task: "Book the room", due: "", notes: "", done: false },
            { id: 2, task: "Make the slides", due: "", notes: "", done: false },
            { id: 3, task: "Send the sign-up link", due: "", notes: "", done: false },
            { id: 4, task: "Print handouts", due: "", notes: "", done: false },
            { id: 5, task: "Test the projector", due: "", notes: "", done: false },
        ];
    }

    return [];
}
// starter tool not all event has every tools
export function starterTools(type: string): ToolKey[] {
    if (type === "Birthday") {
        return ["todo", "wishlist", "guests", "itinerary", "budget"];
    }

    if (type === "Wedding") {
        return ["todo", "wishlist", "guests", "itinerary", "budget"];
    }

    if (type === "Graduation") {
        return ["todo", "guests", "itinerary", "budget"];
    }

    if (type === "Baby shower") {
        return ["todo", "wishlist", "guests", "budget"];
    }

    if (type === "Thanksgiving") {
        return ["todo", "guests", "itinerary", "budget"];
    }

    if (type === "Workshop") {
        return ["todo", "guests", "itinerary", "budget"];
    }

    return [];
}