import { buildApp } from "./app.js";
import { createDb } from "./db.js";
import { connectWebhook } from "./telegram/api.js";

const {
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY,
    PORT = "4000",
    TELEGRAM_BOT_TOKEN,
    TELEGRAM_ADMIN_ID,
    SUPABASE_SECRET_KEY,
    RENDER_EXTERNAL_URL, // set by Render
} = process.env;
if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
    throw new Error("Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY.");
}

const app = buildApp({
    supabaseUrl: SUPABASE_URL,
    supabaseKey: SUPABASE_PUBLISHABLE_KEY,
    logger: true,
    telegram: TELEGRAM_BOT_TOKEN
        ? {
              token: TELEGRAM_BOT_TOKEN,
              adminId: Number(TELEGRAM_ADMIN_ID) || undefined,
              db: SUPABASE_SECRET_KEY
                  ? createDb({
                        supabaseUrl: SUPABASE_URL,
                        supabaseKey: SUPABASE_SECRET_KEY,
                    })
                  : undefined,
          }
        : undefined,
});

// Render sends SIGTERM before it replaces an instance: finish the requests in progress first.
process.once("SIGTERM", () => void app.close().then(() => process.exit(0)));

// Render sends traffic from outside the container, so listen on every interface.
await app.listen({ port: Number(PORT), host: "0.0.0.0" });

// Tell Telegram where to send messages. The API works without the bot, so a failure here must not stop it.
if (TELEGRAM_BOT_TOKEN && RENDER_EXTERNAL_URL) {
    connectWebhook(
        TELEGRAM_BOT_TOKEN,
        `${RENDER_EXTERNAL_URL}/telegram/webhook`,
    ).then(
        () => app.log.info("Telegram bot connected"),
        (error: unknown) => app.log.error(error, "Telegram bot not connected"),
    );
}
