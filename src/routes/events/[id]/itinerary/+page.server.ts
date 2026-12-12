import { error, fail, redirect } from "@sveltejs/kit";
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
        itinerary: planEvent.itinerary,
    };
}

export const actions = {
    add: async ({ request, params, locals }) => {
        const formData = await request.formData();
        const title = String(formData.get("title")).trim();
        const time = String(formData.get("time"));
        const description = String(formData.get("description"));

        if (title === "") {
            return fail(400, { message: "Please enter an item." });
        }
        if (time === "") {
            return fail(400, { message: "Please enter a time." });
        }

        await eventsCollection.updateOne(
            { _id: new ObjectId(params.id), userId: locals.user!.id },
            { $push: { itinerary: { id: Date.now(), title: title, time: time, description: description } } }
        );

        redirect(303, "/events/" + params.id + "/itinerary");
    },
};