import type { PageServerLoad } from "./$types";
import { eventsCollection, summarize } from "#lib/events.server.js";
import { ObjectId } from "mongodb";
import { error } from "@sveltejs/kit";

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