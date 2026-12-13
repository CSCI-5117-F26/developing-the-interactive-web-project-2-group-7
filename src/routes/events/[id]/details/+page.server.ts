import type { PageServerLoad } from "./$types";
import { eventsCollection, summarize } from "#lib/events.server.js";
import { ObjectId } from "mongodb";
import { error, redirect } from "@sveltejs/kit";

export const load: PageServerLoad = async (event) => {
	const planEvent = await eventsCollection.findOne({
		_id: new ObjectId(event.params.id),
		userId: event.locals.user!.id,
	});

	if (!planEvent) {
		throw error(404, "Event not found");
	}

	return {
		event: summarize(planEvent),
		wishlistCount: planEvent.wishlist.length,
		guestCount: planEvent.guests.length,
		itineraryCount: planEvent.itinerary.length,
		budgetTotal: planEvent.budget.total,
	};
};

export const actions = {
	markDone: async ({ request, params, locals }) => {
		const formData = await request.formData();
		const id = Number(formData.get("id"));

		await eventsCollection.updateOne(
			{ _id: new ObjectId(params.id), userId: locals.user!.id, "todos.id": id },
			{ $set: { "todos.$.done": true } }
		);

		redirect(303, "/events/" + params.id + "/details");
	},

	delete: async ({ params, locals }) => {
		await eventsCollection.deleteOne({ _id: new ObjectId(params.id), userId: locals.user!.id });

		redirect(303, "/");
	},
};