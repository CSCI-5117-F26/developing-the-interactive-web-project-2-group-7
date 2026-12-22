import { error, fail, redirect } from "@sveltejs/kit";
import { ObjectId } from "mongodb";
import { eventsCollection } from "#lib/events.server.js";
import type { WishlistItem } from "#lib/types.js";

export async function load({ params, locals }) {
    if (ObjectId.isValid(params.id) === false) {
        error(404, "event not found");
    }

    const planEvent = await eventsCollection.findOne({ _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }] });
    if (planEvent === null) {
        error(404, "event not found");
    }

    const wishlist: WishlistItem[] = [];
    for (const item of planEvent.wishlist) {
        if (item.bought === false) {
            wishlist.push(item);
        }
    }
    for (const item of planEvent.wishlist) {
        if (item.bought === true) {
            wishlist.push(item);
        }
    }

    return {
        eventName: planEvent.name,
        wishlist: wishlist,
    };
}

export const actions = {
    add: async ({ request, params, locals }) => {
        const formData = await request.formData();
        const item = String(formData.get("item")).trim();
        const quantity = Number(formData.get("quantity"));
        const link = String(formData.get("link"));
        const price = Number(formData.get("price"));

        if (item === "") {
            return fail(400, { message: "Please enter an item." });
        }
        if (quantity <= 0) {
            return fail(400, { message: "Please enter a quantity more than 0." });
        }

        const line = { at: new Date(), who: locals.user!.name, text: "added '" + item + "' to the wishlist" };

        await eventsCollection.updateOne(
            { _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }] },
            { $push: { wishlist: { id: Date.now(), item: item, quantity: quantity, link: link, price: price, bought: false }, history: line } }
        );

        redirect(303, "/events/" + params.id + "/wishlist");
    },

    markBought: async ({ request, params, locals }) => {
        const formData = await request.formData();
        const id = Number(formData.get("id"));
        const item = String(formData.get("item"));

        const line = { at: new Date(), who: locals.user!.name, text: "marked '" + item + "' as bought" };

        await eventsCollection.updateOne(
            { _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }], "wishlist.id": id },
            { $set: { "wishlist.$.bought": true }, $push: { history: line } }
        );

        redirect(303, "/events/" + params.id + "/wishlist");
    },

    markNotBought: async ({ request, params, locals }) => {
        const formData = await request.formData();
        const id = Number(formData.get("id"));
        const item = String(formData.get("item"));

        const line = { at: new Date(), who: locals.user!.name, text: "marked '" + item + "' as not bought" };

        await eventsCollection.updateOne(
            { _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }], "wishlist.id": id },
            { $set: { "wishlist.$.bought": false }, $push: { history: line } }
        );

        redirect(303, "/events/" + params.id + "/wishlist");
    },

    edit: async ({ request, params, locals }) => {
        const formData = await request.formData();
        const id = Number(formData.get("id"));
        const item = String(formData.get("item")).trim();
        const quantity = Number(formData.get("quantity"));
        const link = String(formData.get("link"));
        const price = Number(formData.get("price"));

        if (item === "") {
            return fail(400, { message: "Please enter an item." });
        }
        if (quantity <= 0) {
            return fail(400, { message: "Please enter a quantity more than 0." });
        }

        const line = { at: new Date(), who: locals.user!.name, text: "edited wishlist item '" + item + "'" };

        await eventsCollection.updateOne(
            { _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }], "wishlist.id": id },
            { $set: { "wishlist.$.item": item, "wishlist.$.quantity": quantity, "wishlist.$.link": link, "wishlist.$.price": price }, $push: { history: line } }
        );

        redirect(303, "/events/" + params.id + "/wishlist");
    },

    delete: async ({ request, params, locals }) => {
        const formData = await request.formData();
        const id = Number(formData.get("id"));
        const item = String(formData.get("item"));

        const line = { at: new Date(), who: locals.user!.name, text: "removed '" + item + "' from the wishlist" };

        await eventsCollection.updateOne(
            { _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }] },
            { $pull: { wishlist: { id: id } }, $push: { history: line } }
        );

        redirect(303, "/events/" + params.id + "/wishlist");
    },
};