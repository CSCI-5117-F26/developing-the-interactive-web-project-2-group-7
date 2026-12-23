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

    let spent = 0;
    for (const expense of planEvent.budget.expenses) {
        spent = spent + expense.amount;
    }

    return {
        eventName: planEvent.name,
        total: planEvent.budget.total,
        spent: spent,
        expenses: planEvent.budget.expenses,
    };
}

export const actions = {
    add: async ({ request, params, locals }) => {
        const formData = await request.formData();
        const name = String(formData.get("name")).trim();
        const amount = Number(formData.get("amount"));
        const notes = String(formData.get("notes"));

        if (name === "") {
            return fail(400, { message: "Please enter an expense name." });
        }
        if (amount <= 0) {
            return fail(400, { message: "Please enter an amount more than 0." });
        }

        const line = { at: new Date(), who: locals.user!.name, text: "added expense '" + name + "' ($" + amount + ")" };

        await eventsCollection.updateOne(
            { _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }] },
            { $push: { "budget.expenses": { id: Date.now(), name: name, amount: amount, notes: notes }, history: line } }
        );

        redirect(303, "/events/" + params.id + "/budget");
    },

    edit: async ({ request, params, locals }) => {
        const formData = await request.formData();
        const id = Number(formData.get("id"));
        const name = String(formData.get("name")).trim();
        const amount = Number(formData.get("amount"));
        const notes = String(formData.get("notes"));

        if (name === "") {
            return fail(400, { message: "Please enter an expense name." });
        }
        if (amount <= 0) {
            return fail(400, { message: "Please enter an amount more than 0." });
        }

        const line = { at: new Date(), who: locals.user!.name, text: "edited expense '" + name + "'" };

        await eventsCollection.updateOne(
            { _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }], "budget.expenses.id": id },
            { $set: { "budget.expenses.$.name": name, "budget.expenses.$.amount": amount, "budget.expenses.$.notes": notes }, $push: { history: line } }
        );

        redirect(303, "/events/" + params.id + "/budget");
    },

    delete: async ({ request, params, locals }) => {
        const formData = await request.formData();
        const id = Number(formData.get("id"));
        const name = String(formData.get("name"));

        const line = { at: new Date(), who: locals.user!.name, text: "deleted expense '" + name + "'" };

        await eventsCollection.updateOne(
            { _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }] },
            { $pull: { "budget.expenses": { id: id } }, $push: { history: line } }
        );

        redirect(303, "/events/" + params.id + "/budget");
    },

    setTotal: async ({ request, params, locals }) => {
        const formData = await request.formData();
        const total = Number(formData.get("total"));

        if (total < 0) {
            return fail(400, { message: "Please enter a total of 0 or more." });
        }

        const line = { at: new Date(), who: locals.user!.name, text: "set the budget total to $" + total };

        await eventsCollection.updateOne(
            { _id: new ObjectId(params.id), $or: [{ userId: locals.user!.id }, { collaborators: locals.user!.id }] },
            { $set: { "budget.total": total }, $push: { history: line } }
        );

        redirect(303, "/events/" + params.id + "/budget");
    },
};
