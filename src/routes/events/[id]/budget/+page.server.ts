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
        budget: planEvent.budget,
    };
}

export const actions = {
    add: async ({ request, params, locals }) => {
        const formData = await request.formData();
        const task = String(formData.get("task"));
        const due = String(formData.get("due"));
        const notes = String(formData.get("notes"));

        await eventsCollection.updateOne(
            { _id: new ObjectId(params.id), userId: locals.user!.id },
            { $push: { budget: { id: Date.now(), budget: task, due: due, notes: notes, done: false } } }
        );

        redirect(303, "/events/" + params.id + "/budget");
    },

    markDone: async ({ request, params, locals }) => {
        const formData = await request.formData();
        const id = Number(formData.get("id"));

        await eventsCollection.updateOne(
            { _id: new ObjectId(params.id), userId: locals.user!.id, "budget.id": id },
            { $set: { "budget.$.done": true } }
        );

        redirect(303, "/events/" + params.id + "/budget");
    },

    markNotDone: async ({ request, params, locals }) => {
        const formData = await request.formData();
        const id = Number(formData.get("id"));

        await eventsCollection.updateOne(
            { _id: new ObjectId(params.id), userId: locals.user!.id, "todos.id": id },
            { $set: { "budget.$.done": false } }
        );

        redirect(303, "/events/" + params.id + "/budget");
    },
};