import type { PageServerLoad } from "./$types";
import { eventsCollection, summarize } from "#lib/events.server.js";
import { ObjectId } from "mongodb";
import { error, fail, redirect } from "@sveltejs/kit";
import { TOOLS } from "#lib/event-options.js";
import { db } from "#lib/mongo.server.js";

export const load: PageServerLoad = async (event) => {
	const planEvent = await eventsCollection.findOne({
		_id: new ObjectId(event.params.id),
		$or: [{ userId: event.locals.user!.id }, { collaborators: event.locals.user!.id }],
	});

	if (!planEvent) {
		throw error(404, "Event not found");
	}

	const tools: string[] = planEvent.tools;

	let ownerName = "";
	const owner = await db.collection("user").findOne({ _id: new ObjectId(planEvent.userId) });
	if (owner !== null) {
		ownerName = owner.name;
	}

	const people: { id: string; name: string }[] = [];
	if (planEvent.collaborators !== undefined) {
		for (const personId of planEvent.collaborators) {
			const person = await db.collection("user").findOne({ _id: new ObjectId(personId) });
			if (person !== null) {
				people.push({ id: personId, name: person.name });
			}
		}
	}

	return {
		event: summarize(planEvent),
		wishlistCount: planEvent.wishlist.length,
		guestCount: planEvent.guests.length,
		itineraryCount: planEvent.itinerary.length,
		budgetTotal: planEvent.budget.total,
		tools: tools,
		ownerName: ownerName,
		collaborators: people,
		isOwner: planEvent.userId === event.locals.user!.id,
	};
};

export const actions = {
	markDone: async ({ request, params, locals }) => {
		const formData = await request.formData();
		const id = Number(formData.get("id"));

		await eventsCollection.updateOne(
			{ _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }], "todos.id": id },
			{ $set: { "todos.$.done": true } }
		);

		redirect(303, "/events/" + params.id + "/details");
	},

	addTool: async ({ request, params, locals }) => {
		const formData = await request.formData();

		for (const tool of TOOLS) {
			if (tool.value === formData.get("tool")) {
				const sameTool = await eventsCollection.findOne({ _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }], tools: tool.value });
				if (sameTool === null) {
					await eventsCollection.updateOne(
						{ _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }] },
						{ $push: { tools: tool.value } }
					);
				}
			}
		}

		redirect(303, "/events/" + params.id + "/details");
	},

	removeTool: async ({ request, params, locals }) => {
		const formData = await request.formData();

		for (const tool of TOOLS) {
			if (tool.value === formData.get("tool")) {
				await eventsCollection.updateOne(
					{ _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }] },
					{ $pull: { tools: tool.value } }
				);
			}
		}

		redirect(303, "/events/" + params.id + "/details");
	},

	createInvite: async ({ params, locals, url }) => {
		const planEvent = await eventsCollection.findOne({ _id: new ObjectId(params.id), userId: locals.user!.id });
		if (planEvent === null) {
			return fail(403, { message: "Only the owner can add collaborators.", inviteLink: "" });
		}

		const code = crypto.randomUUID();

		await db.collection("invites").insertOne({
			code: code,
			eventId: params.id,
			createdBy: locals.user!.id,
			createdAt: new Date(),
			usedBy: null,
		});

		return { message: "Send this invitation to one user. The link expires after a week", inviteLink: url.origin + "/join/" + code };
	},

	leave: async ({ params, locals }) => {
		await eventsCollection.updateOne(
			{ _id: new ObjectId(params.id) },
			{ $pull: { collaborators: locals.user!.id } }
		);

		redirect(303, "/");
	},

	removeCollaborator: async ({ request, params, locals }) => {
		const formData = await request.formData();
		const person = String(formData.get("person"));

		await eventsCollection.updateOne(
			{ _id: new ObjectId(params.id), userId: locals.user!.id },
			{ $pull: { collaborators: person } }
		);

		redirect(303, "/events/" + params.id + "/details");
	},

	delete: async ({ params, locals }) => {
		await eventsCollection.deleteOne({ _id: new ObjectId(params.id), userId: locals.user!.id });

		redirect(303, "/");
	},
};