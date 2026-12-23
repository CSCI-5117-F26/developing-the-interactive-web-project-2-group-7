import type { PageServerLoad } from "./$types";
import { eventsCollection, summarize } from "#lib/events.server.js";
import { ObjectId } from "mongodb";
import { error, fail, redirect } from "@sveltejs/kit";
import { TOOLS } from "#lib/event-options.js";
import { db } from "#lib/mongo.server.js";

export const load: PageServerLoad = async (event) => {
	if (ObjectId.isValid(event.params.id) === false) {
		error(404, "Event not found");
	}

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

	const history: { at: Date; who: string; text: string }[] = [];
	if (planEvent.history !== undefined) {
		for (const line of planEvent.history) {
			history.unshift(line);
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
		history: history.slice(0, 10),
	};
};

export const actions = {
	markDone: async ({ request, params, locals }) => {
		const formData = await request.formData();
		const id = Number(formData.get("id"));
		const task = String(formData.get("task"));

		const line = { at: new Date(), who: locals.user!.name, text: "ticked to-do '" + task + "'" };

		await eventsCollection.updateOne(
			{ _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }], "todos.id": id },
			{ $set: { "todos.$.done": true }, $push: { history: line } }
		);

		redirect(303, "/events/" + params.id + "/details");
	},

	addTool: async ({ request, params, locals }) => {
		const formData = await request.formData();

		for (const tool of TOOLS) {
			if (tool.value === formData.get("tool")) {
				const sameTool = await eventsCollection.findOne({ _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }], tools: tool.value });
				if (sameTool === null) {
					const line = { at: new Date(), who: locals.user!.name, text: "added the " + tool.label + " tool" };

					await eventsCollection.updateOne(
						{ _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }] },
						{ $push: { tools: tool.value, history: line } }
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
				const line = { at: new Date(), who: locals.user!.name, text: "removed the " + tool.label + " tool" };

				await eventsCollection.updateOne(
					{ _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }] },
					{ $pull: { tools: tool.value }, $push: { history: line } }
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
		const line = { at: new Date(), who: locals.user!.name, text: "left the event" };

		await eventsCollection.updateOne(
			{ _id: new ObjectId(params.id) },
			{ $pull: { collaborators: locals.user!.id }, $push: { history: line } }
		);

		redirect(303, "/");
	},

	removeCollaborator: async ({ request, params, locals }) => {
		const formData = await request.formData();
		const person = String(formData.get("person"));

		const line = { at: new Date(), who: locals.user!.name, text: "removed a collaborator" };

		await eventsCollection.updateOne(
			{ _id: new ObjectId(params.id), userId: locals.user!.id },
			{ $pull: { collaborators: person }, $push: { history: line } }
		);

		redirect(303, "/events/" + params.id + "/details");
	},

	delete: async ({ params, locals }) => {
		await eventsCollection.deleteOne({ _id: new ObjectId(params.id), userId: locals.user!.id });

		redirect(303, "/");
	},
};