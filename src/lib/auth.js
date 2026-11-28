import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";

// reuse one Mongo connection across hot reloads / serverless invocations
const globalForMongo = globalThis;
const client = (globalForMongo._mongoClient ??= new MongoClient(process.env.MONGO_DB_URI));
const db = client.db(process.env.AUTH_DB_NAME || "ai_prompt_sharing");

export const auth = betterAuth({
  database: mongodbAdapter(db),
  emailAndPassword: { enabled: true, minPasswordLength: 6 },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    },
  },
  user: {
    additionalFields: {
      // input:false means nobody can send their own role from the browser.
      // Email signup AND Google login both start as "user".
      role: { type: "string", required: false, defaultValue: "user", input: false },
      isPremium: { type: "boolean", required: false, defaultValue: false, input: false },
    },
  },
  plugins: [
    // issues short-lived JWTs (/api/auth/token) and publishes public keys (/api/auth/jwks);
    // the Express server verifies every API request with them
    jwt({
      jwt: {
        expirationTime: "15m",
        definePayload: ({ user }) => ({ email: user.email, name: user.name }),
      },
    }),
  ],
});
