import { error, fail, redirect } from "@sveltejs/kit";
import { ObjectId } from "mongodb";
import { eventsCollection } from "#lib/events.server.js";
import type { ItineraryItem } from "#lib/types.js";

function byTime(a: ItineraryItem, b: ItineraryItem) {
    if (a.time < b.time) {
        return -1;
    } else if (a.time > b.time) {
        return 1;
    }
    return 0;
}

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
        itinerary: planEvent.itinerary.sort(byTime),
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

        const line = { at: new Date(), who: locals.user!.name, text: "added '" + title + "' to the itinerary" };

        await eventsCollection.updateOne(
            { _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }] },
            { $push: { itinerary: { id: Date.now(), title: title, time: time, description: description }, history: line } }
        );

        redirect(303, "/events/" + params.id + "/itinerary");
    },

    edit: async ({ request, params, locals }) => {
        const formData = await request.formData();
        const id = Number(formData.get("id"));
        const title = String(formData.get("title")).trim();
        const time = String(formData.get("time"));
        const description = String(formData.get("description"));

        if (title === "") {
            return fail(400, { message: "Please enter an item." });
        }
        if (time === "") {
            return fail(400, { message: "Please enter a time." });
        }

        const line = { at: new Date(), who: locals.user!.name, text: "edited activity '" + title + "'" };

        await eventsCollection.updateOne(
            { _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }], "itinerary.id": id },
            { $set: { "itinerary.$.title": title, "itinerary.$.time": time, "itinerary.$.description": description }, $push: { history: line } }
        );

        redirect(303, "/events/" + params.id + "/itinerary");
    },

    delete: async ({ request, params, locals }) => {
        const formData = await request.formData();
        const id = Number(formData.get("id"));
        const title = String(formData.get("title"));

        const line = { at: new Date(), who: locals.user!.name, text: "removed activity '" + title + "'" };

        await eventsCollection.updateOne(
            { _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }] },
            { $pull: { itinerary: { id: id } }, $push: { history: line } }
        );

        redirect(303, "/events/" + params.id + "/itinerary");
    },
};
