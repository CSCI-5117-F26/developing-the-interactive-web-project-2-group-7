import { betterAuth } from "better-auth";
import { db, mongo_client } from "./mongo.server";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { sveltekitCookies } from "better-auth/svelte-kit";
import { getRequestEvent } from "$app/server";
import { BETTER_AUTH_SECRET, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET } from "$app/env/private";
import { BETTER_AUTH_URL } from "$app/env/public";
// import { sendEmail } from "./email";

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
  },

  // "Continue with Google", Google login with the same email as an existing Plan-it account gives error- needs to be fixed 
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