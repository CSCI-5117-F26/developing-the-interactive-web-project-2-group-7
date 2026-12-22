import { betterAuth } from "better-auth";
import { ObjectId } from "mongodb";
import { db, mongo_client } from "./mongo.server";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { sveltekitCookies } from "better-auth/svelte-kit";
import { getRequestEvent } from "$app/server";
import { BETTER_AUTH_SECRET, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET } from "$app/env/private";
import { BETTER_AUTH_URL } from "$app/env/public";
import { waitUntil } from "@vercel/functions";
import { sendEmail } from "./email.server";

function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

// Google login should only turn on when both keys are set
export const googleEnabled = Boolean(GOOGLE_CLIENT_ID && GOOGLE_CLIENT_SECRET);

export const auth = betterAuth({
  secret: BETTER_AUTH_SECRET,
  // Amelia should change this vercel- BETTER_AUTH_URL shouldn't end with a /
  // drop a trailing "/" (".../" + "/api/auth" would make every login request 404)
  baseURL: BETTER_AUTH_URL.replace(/\/+$/, ''),

  user: {
    changeEmail: {
      enabled: true,
      updateEmailWithoutVerification: true
    },
  },
  // Email verification-> after signup we email a "verify" link, but nobody is blocked(can improve this part-future). Clicking it sets emailVerified: true 
  emailVerification: {
    sendOnSignUp: true,
    autoSignInAfterVerification: true, 
    expiresIn: 60 * 60 * 24, // link works for 24 hours
    sendVerificationEmail: async ({ user, url }) => {
      waitUntil(
        sendEmail({
          to: user.email,
          subject: "Verify your Plan-it email",
          text: `Hi ${user.name},\n\nWelcome to Plan-it! Click this link to verify your email (it expires in 24 hours):\n${url}\n\nIf you didn't sign up, you can ignore this email.\n\nPlan-it`,
          html: `<p>Hi ${escapeHtml(user.name)},</p><p>Welcome to Plan-it! <a href="${url}">Verify your email</a> (this link expires in 24 hours).</p><p>If you didn't sign up, you can ignore this email.</p><p>Plan-it</p>`,
        }).catch((err) => console.error("Verification email failed", err))
      );
    },
  },

  database: mongodbAdapter(db, {
    client:mongo_client,
  }),

  advanced: {
    database: {
      joins: true,
    },
  },

  plugins: [sveltekitCookies(getRequestEvent)],

  emailAndPassword: {
    enabled: true,
    // Forgot password-> email a link to /reset-password (valid for 1 hour)
    sendResetPassword: async ({ user, url }) => {
      waitUntil(
        sendEmail({
          to: user.email,
          subject: "Reset your Plan-it password",
          text: `Hi ${user.name},\n\nClick this link to choose a new password (it expires in 1 hour):\n${url}\n\nIf you didn't ask for this, you can ignore this email.\n\nPlan-it`,
          html: `<p>Hi ${escapeHtml(user.name)},</p><p><a href="${url}">Choose a new password</a> (this link expires in 1 hour).</p><p>If you didn't ask for this, you can ignore this email.</p><p>Plan-it</p>`,
        }).catch((err) => console.error("Reset email failed", err))
      );
    },
    // After a reset, sign out every other device that was logged in with the old password
    revokeSessionsOnPasswordReset: true,
    // Reset link marks the email as verified 
    onPasswordReset: async ({ user }) => {
      if (!ObjectId.isValid(user.id)) return;
      await db.collection("user").updateOne({ _id: new ObjectId(user.id) }, { $set: { emailVerified: true } });
    },
  },

  account: {
    accountLinking: {
      // "Continue with Google" with the same email as an existing Plan-it password account signs into that account
      requireLocalEmailVerified: false,
    },
  },

  socialProviders: googleEnabled
    ? {
        google: {
          clientId: GOOGLE_CLIENT_ID,
          clientSecret: GOOGLE_CLIENT_SECRET,
          prompt: "select_account", // user picks which Google account
        },
      }
    : {},
});