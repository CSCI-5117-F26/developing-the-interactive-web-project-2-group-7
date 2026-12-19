import { fail, redirect } from "@sveltejs/kit";
import { ObjectId } from "mongodb";
import { db } from "#lib/mongo.server.js";
import { eventsCollection } from "#lib/events.server.js";

const sevenDays = 7 * 24 * 60 * 60 * 1000;

export async function load({ params, locals }) {
    const invite = await db.collection("invites").findOne({ code: params.code });
    if (invite === null) {
        return { problem: "This invite link doesn't exist.", eventName: "", eventId: "" };
    }

    if (invite.usedBy !== null) {
        return { problem: "This invite link was already used.", eventName: "", eventId: "" };
    }

    if (Date.now() - invite.createdAt.getTime() > sevenDays) {
        return { problem: "This invite link has expired. Ask for a new one.", eventName: "", eventId: "" };
    }

    const planEvent = await eventsCollection.findOne({ _id: new ObjectId(invite.eventId) });
    if (planEvent === null) {
        return { problem: "This event was deleted.", eventName: "", eventId: "" };
    }

    const mine = await eventsCollection.findOne({ _id: new ObjectId(invite.eventId), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }] });
    if (mine !== null) {
        return { problem: "You already have this event.", eventName: planEvent.name, eventId: invite.eventId };
    }

    return { problem: "", eventName: planEvent.name, eventId: invite.eventId };
}

export const actions = {
    join: async ({ params, locals }) => {
        const invite = await db.collection("invites").findOne({ code: params.code });
        if (invite === null) {
            return fail(400, { message: "This invite link doesn't exist." });
        }

        if (Date.now() - invite.createdAt.getTime() > sevenDays) {
            return fail(400, { message: "This invite link has expired. Ask for a new one." });
        }

        const result = await db.collection("invites").updateOne(
            { code: params.code, usedBy: null },
            { $set: { usedBy: locals.user!.id, usedAt: new Date() } }
        );
        if (result.modifiedCount === 0) {
            return fail(400, { message: "This invite link was already used." });
        }

        const line = { at: new Date(), who: locals.user!.name, text: "joined the event" };

        await eventsCollection.updateOne(
            { _id: new ObjectId(invite.eventId) },
            { $addToSet: { collaborators: locals.user!.id }, $push: { history: line } }
        );

        redirect(303, "/events/" + invite.eventId + "/details");
    },
};
