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
        guests: planEvent.guests,
    };
}

export const actions = {
    add: async ({ request, params, locals }) => {
        const formData = await request.formData();
        const name = String(formData.get("name")).trim();
        const phone = String(formData.get("phone"));
        const email = String(formData.get("email"));
        let rsvp: "Waiting" | "Yes" | "No" = "Waiting";
        if (formData.get("rsvp") === "Yes") {
            rsvp = "Yes";
        }
        if (formData.get("rsvp") === "No") {
            rsvp = "No";
        }

        if (name === "") {
            return fail(400, { message: "Please enter a name." });
        }

        const line = { at: new Date(), who: locals.user!.name, text: "added guest '" + name + "'" };

        await eventsCollection.updateOne(
            { _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }] },
            { $push: { guests: { id: Date.now(), name: name, phone: phone, email: email, rsvp: rsvp }, history: line } }
        );

        redirect(303, "/events/" + params.id + "/guests");
    },

    edit: async ({ request, params, locals }) => {
        const formData = await request.formData();
        const id = Number(formData.get("id"));
        const name = String(formData.get("name")).trim();
        const phone = String(formData.get("phone"));
        const email = String(formData.get("email"));
        let rsvp: "Waiting" | "Yes" | "No" = "Waiting";
        if (formData.get("rsvp") === "Yes") {
            rsvp = "Yes";
        }
        if (formData.get("rsvp") === "No") {
            rsvp = "No";
        }

        if (name === "") {
            return fail(400, { message: "Please enter a name." });
        }

        const line = { at: new Date(), who: locals.user!.name, text: "edited guest '" + name + "'" };

        await eventsCollection.updateOne(
            { _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }], "guests.id": id },
            { $set: { "guests.$.name": name, "guests.$.phone": phone, "guests.$.email": email, "guests.$.rsvp": rsvp }, $push: { history: line } }
        );

        redirect(303, "/events/" + params.id + "/guests");
    },

    delete: async ({ request, params, locals }) => {
        const formData = await request.formData();
        const id = Number(formData.get("id"));
        const name = String(formData.get("name"));

        const line = { at: new Date(), who: locals.user!.name, text: "removed guest '" + name + "'" };

        await eventsCollection.updateOne(
            { _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }] },
            { $pull: { guests: { id: id } }, $push: { history: line } }
        );

        redirect(303, "/events/" + params.id + "/guests");
    },
};
