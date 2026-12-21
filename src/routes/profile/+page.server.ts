import { getEventSummaries } from '#lib/events.server.js';
import type { PageServerLoad } from './$types';
import { db, EJSON } from '#lib/mongo.server.ts'
import { ObjectId } from 'mongodb';
import { auth } from '#lib/auth.server.ts';


export const load: PageServerLoad = async ({ locals }) => {
    return { events: await getEventSummaries(locals.user.id) };
};

export const actions = {
    edit: async ({ request, locals }) => {
        const formData = await request.formData();
        const user = await db.collection("user")
        .findOne({ _id: new ObjectId(locals.user.id) })
        if (user) {
            let result
            if (formData.get("username")) {
                const username = String(formData.get('username')).trim();
                result = await db.collection("user").updateOne( user, { $set: { name: username } })
            }
            if (formData.get("email")) {
                const email = String(formData.get('email')).trim();
                result = await auth.api.changeEmail({
                    body: {
                    newEmail: email,
                    callbackURL: "/profile" 
                    },
                    headers: request.headers
                });
            }
            if (formData.get("password")) {
                const password = String(formData.get('password')).trim();
                const currentPassword = String(formData.get('currentPassword')).trim();
                result = await auth.api.changePassword({
                    body: {
                        newPassword: password, 
                        currentPassword: currentPassword, 
                        revokeOtherSessions: true, 
                    },
                    headers: request.headers,
                });
            }
            return EJSON.serialize(result)
        }

    }
};