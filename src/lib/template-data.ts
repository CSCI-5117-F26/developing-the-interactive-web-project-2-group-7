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