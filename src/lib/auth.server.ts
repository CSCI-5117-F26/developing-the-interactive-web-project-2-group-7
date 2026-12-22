import { betterAuth } from "better-auth";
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
  baseURL: BETTER_AUTH_URL,

  user: {
    changeEmail: {
      enabled: true,
      updateEmailWithoutVerification: true
    },
  },
  // emailVerification: {
  //   sendVerificationEmail: async ({ user, url }) => {
  //     void sendEmail({
  //       to: user.email,
  //       subject: "Verify your email address",
  //       text: `Verify your email address: ${url}`,
  //     });
  //   },
  // },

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