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

        await eventsCollection.updateOne(
            { _id: new ObjectId(params.id), userId: locals.user!.id },
            { $push: { "budget.expenses": { id: Date.now(), name: name, amount: amount, notes: notes } } }
        );

        redirect(303, "/events/" + params.id + "/budget");
    },
};