import { error, fail, redirect } from "@sveltejs/kit";
import { ObjectId } from "mongodb";
import { eventsCollection } from "#lib/events.server.js";

export async function load({ params, locals }) {
    if (ObjectId.isValid(params.id) === false) {
        error(404, "event not found");
    }

    const planEvent = await eventsCollection.findOne({ _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }] });
    if (planEvent === null) {
        error(404, "event not found");
    }

    return {
        eventName: planEvent.name,
        todos: planEvent.todos,
    };
}

export const actions = {
    add: async ({ request, params, locals }) => {
        const formData = await request.formData();
        const task = String(formData.get("task")).trim();
        const due = String(formData.get("due"));
        const notes = String(formData.get("notes"));

        if (task === "") {
            return fail(400, { message: "Please enter a task." });
        }

        const line = { at: new Date(), who: locals.user!.name, text: "added to-do '" + task + "'" };

        await eventsCollection.updateOne(
            { _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }] },
            { $push: { todos: { id: Date.now(), task: task, due: due, notes: notes, done: false }, history: line } }
        );

        redirect(303, "/events/" + params.id + "/todo");
    },

    markDone: async ({ request, params, locals }) => {
        const formData = await request.formData();
        const id = Number(formData.get("id"));
        const task = String(formData.get("task"));

        const line = { at: new Date(), who: locals.user!.name, text: "ticked to-do '" + task + "'" };

        await eventsCollection.updateOne(
            { _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }], "todos.id": id },
            { $set: { "todos.$.done": true }, $push: { history: line } }
        );

        redirect(303, "/events/" + params.id + "/todo");
    },

    markNotDone: async ({ request, params, locals }) => {
        const formData = await request.formData();
        const id = Number(formData.get("id"));
        const task = String(formData.get("task"));

        const line = { at: new Date(), who: locals.user!.name, text: "unticked to-do '" + task + "'" };

        await eventsCollection.updateOne(
            { _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }], "todos.id": id },
            { $set: { "todos.$.done": false }, $push: { history: line } }
        );

        redirect(303, "/events/" + params.id + "/todo");
    },

    edit: async ({ request, params, locals }) => {
        const formData = await request.formData();
        const id = Number(formData.get("id"));
        const task = String(formData.get("task")).trim();
        const due = String(formData.get("due"));
        const notes = String(formData.get("notes"));

        if (task === "") {
            return fail(400, { message: "Please enter a task." });
        }

        const line = { at: new Date(), who: locals.user!.name, text: "edited to-do '" + task + "'" };

        await eventsCollection.updateOne(
            { _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }], "todos.id": id },
            { $set: { "todos.$.task": task, "todos.$.due": due, "todos.$.notes": notes }, $push: { history: line } }
        );

        redirect(303, "/events/" + params.id + "/todo");
    },

    delete: async ({ request, params, locals }) => {
        const formData = await request.formData();
        const id = Number(formData.get("id"));
        const task = String(formData.get("task"));

        const line = { at: new Date(), who: locals.user!.name, text: "deleted to-do '" + task + "'" };

        await eventsCollection.updateOne(
            { _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }] },
            { $pull: { todos: { id: id } }, $push: { history: line } }
        );

        redirect(303, "/events/" + params.id + "/todo");
    },
};