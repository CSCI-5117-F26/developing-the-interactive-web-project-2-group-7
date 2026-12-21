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
        event: {
            name: planEvent.name,
            description: planEvent.description,
            date: planEvent.date,
            time: planEvent.time,
            location: planEvent.location,
        },
    };
}

export const actions = {
    save: async ({ request, params, locals }) => {
        const formData = await request.formData();
        const name = String(formData.get("name")).trim();
        const description = String(formData.get("description")).trim();
        const date = String(formData.get("date"));
        const time = String(formData.get("time"));
        const location = String(formData.get("location")).trim();

        if (name === "") {
            return fail(400, { message: "Please enter an event name." });
        }
        if (date === "") {
            return fail(400, { message: "Please enter a date." });
        }
        if (time === "") {
            return fail(400, { message: "Please enter a time." });
        }
        if (location === "") {
            return fail(400, { message: "Please enter a location." });
        }

        const line = { at: new Date(), who: locals.user!.name, text: "edited the event details" };

        await eventsCollection.updateOne(
            { _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }] },
            { $set: { name: name, description: description, date: date, time: time, location: location }, $push: { history: line } }
        );

        redirect(303, "/events/" + params.id + "/details");
    },
};
