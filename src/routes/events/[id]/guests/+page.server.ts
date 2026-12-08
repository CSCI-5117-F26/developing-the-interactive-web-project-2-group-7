import { error, redirect } from "@sveltejs/kit";
import { ObjectId } from "mongodb";
import { eventsCollection } from "#lib/events.server.js";

export async function load({ params, locals }) {
    if (ObjectId.isValid(params.id) === false) {
        error(404, "event not found");
    }

    const planEvent = await eventsCollection.findOne({ _id: new ObjectId(params.id), userId: locals.user!.id });
    if (planEvent === null) {
        error(404, "event not found");
    }

    return {
        eventName: planEvent.name,
        guests: planEvent.guests,
    };
}

export const actions = {
    add: async ({ request, params, locals }) => {
        const formData = await request.formData();
        const guestname = String(formData.get("guestname"));
        const due = String(formData.get("due"));
        const notes = String(formData.get("notes"));

        await eventsCollection.updateOne(
            { _id: new ObjectId(params.id), userId: locals.user!.id },
            { $push: { guests: { id: Date.now(), guestname: guestname, due: due, notes: notes, done: false } } }
        );

        redirect(303, "/events/" + params.id + "/todo");
    },

    markDone: async ({ request, params, locals }) => {
        const formData = await request.formData();
        const id = Number(formData.get("id"));

        await eventsCollection.updateOne(
            { _id: new ObjectId(params.id), userId: locals.user!.id, "guests.id": id },
            { $set: { "guests.$.done": true } }
        );

        redirect(303, "/events/" + params.id + "/guests");
    },

    markNotDone: async ({ request, params, locals }) => {
        const formData = await request.formData();
        const id = Number(formData.get("id"));

        await eventsCollection.updateOne(
            { _id: new ObjectId(params.id), userId: locals.user!.id, "guests.id": id },
            { $set: { "guests.$.done": false } }
        );

        redirect(303, "/events/" + params.id + "/guests");
    },
};