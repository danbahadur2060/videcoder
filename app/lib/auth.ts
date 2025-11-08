// src/lib/auth.ts
import { db } from "@/config/db";
import { betterAuth } from "better-auth";
// Common adapter import path — if this fails, try:
// import { drizzleAdapter } from "better-auth/drivers/drizzle";
// or import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { drizzleAdapter } from "better-auth/adapters/drizzle";

if (!process.env.BETTER_AUTH_SECRET) {
  console.warn("BETTER_AUTH_SECRET is not set. Set it in .env for production.");
}

export const auth = betterAuth({
  database: drizzleAdapter(db, { provider: "pg" }), // provider: "pg" for Postgres/Neon
  secret: process.env.BETTER_AUTH_SECRET,
  baseUrl: process.env.NEXT_PUBLIC_BETTER_AUTH_URL || "/api/auth",
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true, // toggle if you don't want verification
  },
  providers: {
    google: {
      enabled: !!process.env.GOOGLE_CLIENT_ID,
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    },
    github: {
      enabled: !!process.env.GITHUB_CLIENT_ID,
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
    },
  },
});

export const handlers = auth.handler;
export const api = auth.api;
