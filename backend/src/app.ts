import Fastify, { type FastifyInstance } from "fastify";
import { createDb, type DbConfig } from "./db.js";
import { HttpError } from "./errors.js";
import { adminRoutes } from "./routes/admin.js";
import { accountRoutes } from "./routes/account.js";
import { eventRoutes } from "./routes/events.js";

interface AppOptions extends DbConfig {
    logger?: boolean;
}

export function buildApp({
    logger = false,
    ...config
}: AppOptions): FastifyInstance {
    const app = Fastify({ logger });

    app.decorateRequest("db");

    app.setErrorHandler((error, request, reply) => {
        if (error instanceof HttpError) {
            return reply.code(error.status).send({ error: error.message });
        }
        // Fastify's own errors: a failed schema check, or a body that is not JSON.
        const status = (error as { statusCode?: number }).statusCode;
        if (status && status < 500) {
            return reply.code(status).send({ error: (error as Error).message });
        }
        request.log.error(error);
        return reply.code(500).send({ error: "Something went wrong." });
    });

    // Does not touch the database, so Render can tell a broken API from a sleeping database.
    app.get("/health", async () => ({ status: "ok" }));

    app.register(async (visitors) => {
        const db = createDb(config);
        visitors.addHook("onRequest", async (request) => {
            request.db = db;
        });
        visitors.register(eventRoutes, { prefix: "/events" });
    });

    app.register(async (accounts) => {
        accounts.addHook("onRequest", async (request) => {
            const token = /^Bearer (\S+)$/.exec(
                request.headers.authorization ?? "",
            )?.[1];
            if (!token) throw new HttpError(401, "Sign in first.");
            // Queries run as this person: Supabase checks the token, and row level security applies.
            request.db = createDb(config, token);
        });
        accounts.register(accountRoutes);
        accounts.register(adminRoutes, { prefix: "/admin/events" });
    });

    return app;
}
