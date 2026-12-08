import { redirect } from "@sveltejs/kit";
import { ObjectId } from "mongodb";
import { eventsCollection } from "#lib/events.server.js";

export const actions = {
    add: async ({ request, params, locals }) => {
        const formData = await request.formData();
        const task = String(formData.get("task"));
        const due = String(formData.get("due"));
        const notes = String(formData.get("notes"));

        await eventsCollection.updateOne(
            { _id: new ObjectId(params.id), userId: locals.user!.id },
            { $push: { todos: { id: Date.now(), task: task, due: due, notes: notes, done: false } } }
        );

        redirect(303, "/events/" + params.id + "/todo");
    },
};