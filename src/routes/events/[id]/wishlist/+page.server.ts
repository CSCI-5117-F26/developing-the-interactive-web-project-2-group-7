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
        wishlist: planEvent.wishlist,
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

        await eventsCollection.updateOne(
            { _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }] },
            { $push: { wishlist: { id: Date.now(), item: item, quantity: quantity, link: link, price: price, bought: false } } }
        );

        redirect(303, "/events/" + params.id + "/wishlist");
    },

    markBought: async ({ request, params, locals }) => {
        const formData = await request.formData();
        const id = Number(formData.get("id"));

        await eventsCollection.updateOne(
            { _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }], "wishlist.id": id },
            { $set: { "wishlist.$.bought": true } }
        );

        redirect(303, "/events/" + params.id + "/wishlist");
    },

    markNotBought: async ({ request, params, locals }) => {
        const formData = await request.formData();
        const id = Number(formData.get("id"));

        await eventsCollection.updateOne(
            { _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }], "wishlist.id": id },
            { $set: { "wishlist.$.bought": false } }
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

        await eventsCollection.updateOne(
            { _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }], "wishlist.id": id },
            { $set: { "wishlist.$.item": item, "wishlist.$.quantity": quantity, "wishlist.$.link": link, "wishlist.$.price": price } }
        );

        redirect(303, "/events/" + params.id + "/wishlist");
    },

    delete: async ({ request, params, locals }) => {
        const formData = await request.formData();
        const id = Number(formData.get("id"));

        await eventsCollection.updateOne(
            { _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }] },
            { $pull: { wishlist: { id: id } } }
        );

        redirect(303, "/events/" + params.id + "/wishlist");
    },
};