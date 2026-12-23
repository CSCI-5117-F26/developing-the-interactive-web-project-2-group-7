import { getEventSummaries, eventsCollection } from '#lib/events.server.js';
import type { Actions, PageServerLoad } from './$types';
import { fail, redirect } from '@sveltejs/kit';
import { APIError } from 'better-auth/api';
import { db } from '#lib/mongo.server.ts';
import { ObjectId } from 'mongodb';
import { auth } from '#lib/auth.server.ts';
import { subscriptionsCollection } from '#lib/push.server.ts';

export const load: PageServerLoad = async ({ locals }) => {
    return { events: await getEventSummaries(locals.user!.id) };
};

// Success: the popup closes and the page shows the message
// Failure: the popup stays open and shows it
export const actions: Actions = {
    edit: async ({ request, locals }) => {
        const formData = await request.formData();

        if (formData.get('username')) {
            const username = String(formData.get('username')).trim();
            if (!username) return fail(400, { message: 'Please enter a username.' });
            await db.collection('user').updateOne({ _id: new ObjectId(locals.user!.id) }, { $set: { name: username } });
            return { message: 'Username updated.' };
        }

        if (formData.get('password')) {
            const password = String(formData.get('password')).trim();
            const currentPassword = String(formData.get('currentPassword')).trim();
            try {
                await auth.api.changePassword({
                    body: { newPassword: password, currentPassword: currentPassword, revokeOtherSessions: true },
                    headers: request.headers
                });
            } catch (error) {
                if (error instanceof APIError) {
                    if (error.message === 'Invalid password') return fail(400, { message: 'Current password is incorrect.' });
                    if (error.message === 'Password too short') return fail(400, { message: 'New password must be at least 8 characters.' });
                    // Google-only accounts have no password so this msg
                    if (error.message === 'Credential account not found') return fail(400, { message: 'You sign in with Google, so there is no password to change.' });
                    return fail(400, { message: error.message });
                }
                return fail(500, { message: 'Something went wrong. Please try again.' });
            }
            return { message: 'Password updated.' };
        }

        return fail(400, { message: 'Nothing to save.' });
    },

    // Delete the account 
    deleteAccount: async ({ request, locals }) => {
        const userId = locals.user!.id;

        // log out first 
        await auth.api.signOut({ headers: request.headers });

        await eventsCollection.deleteMany({ userId: userId }); // events they own
        await eventsCollection.updateMany({ collaborators: userId }, { $pull: { collaborators: userId } }); // events they helped plan
        await db.collection('invites').deleteMany({ createdBy: userId });
        await subscriptionsCollection.deleteMany({ userId: userId });

        const ctx = await auth.$context;
        await ctx.internalAdapter.deleteUser(userId);

        redirect(303, '/');
    }
};