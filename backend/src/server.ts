import { buildApp } from "./app.js";

const { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, PORT = "4000" } = process.env;
if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
    throw new Error("Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY.");
}

const app = buildApp({
    supabaseUrl: SUPABASE_URL,
    supabaseKey: SUPABASE_PUBLISHABLE_KEY,
    logger: true,
});

// Render sends SIGTERM before it replaces an instance: finish the requests in progress first.
process.once("SIGTERM", () => void app.close().then(() => process.exit(0)));

// Render sends traffic from outside the container, so listen on every interface.
await app.listen({ port: Number(PORT), host: "0.0.0.0" });
