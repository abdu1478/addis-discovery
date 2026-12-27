import { createHash } from "node:crypto";
import rateLimit from "@fastify/rate-limit";
import underPressure from "@fastify/under-pressure";
import Fastify, { type FastifyInstance, type FastifyRequest } from "fastify";
import { createCache } from "./cache.js";
import { createDb, type DbConfig } from "./db.js";
import { HttpError } from "./errors.js";
import { adminRoutes } from "./routes/admin.js";
import { accountRoutes } from "./routes/account.js";
import { eventRoutes, loadUpcomingEvents } from "./routes/events.js";
import { telegramRoutes, type TelegramConfig } from "./routes/telegram.js";

interface AppOptions extends DbConfig {
    logger?: boolean;
    /** Requests a minute from one address, for public routes. */
    publicLimit?: number;
    /** Requests a minute from one signed-in person. */
    accountLimit?: number;
    /** Leave out to run without the Telegram bot. */
    telegram?: TelegramConfig;
}

const UPCOMING_TTL_MS = 15_000;

/** Render's edge sets this header itself, so a visitor cannot fake it. */
function clientAddress(request: FastifyRequest): string {
    const address = request.headers["cf-connecting-ip"];
    return typeof address === "string" ? address : request.ip;
}

/** The site's server sends everyone's requests from a few addresses, so people are told apart by their token. */
function person(request: FastifyRequest): string {
    return createHash("sha256")
        .update(request.headers.authorization ?? clientAddress(request))
        .digest("base64");
}

export function buildApp({
    logger = false,
    publicLimit = 600,
    accountLimit = 120,
    telegram,
    ...config
}: AppOptions): FastifyInstance {
    const app = Fastify({
        logger,
        // Events are small. Refuse anything bigger before reading it.
        bodyLimit: 64 * 1024,
        // Drop connections that send their request too slowly.
        requestTimeout: 15_000,
    });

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

    // Answer 503 at once when overloaded, instead of slowing down for everyone. The site then shows its fallback.
    app.register(underPressure, {
        maxEventLoopDelay: 1000,
        maxRssBytes: 420 * 1024 * 1024, // the free Render plan has 512 MB
        retryAfter: 10,
    });

    // Does not touch the database, so Render can tell a broken API from a sleeping database.
    app.get("/health", async () => ({ status: "ok" }));

    const publicDb = createDb(config);
    const upcoming = createCache(
        () => loadUpcomingEvents(publicDb),
        UPCOMING_TTL_MS,
    );

    app.register(async (visitors) => {
        await visitors.register(rateLimit, {
            max: publicLimit,
            timeWindow: "1 minute",
            keyGenerator: clientAddress,
        });
        visitors.addHook("onRequest", async (request) => {
            request.db = publicDb;
        });
        visitors.register(eventRoutes, { prefix: "/events", upcoming });
    });

    app.register(async (accounts) => {
        await accounts.register(rateLimit, {
            max: accountLimit,
            timeWindow: "1 minute",
            keyGenerator: person,
        });
        accounts.addHook("onRequest", async (request) => {
            const token = /^Bearer (\S+)$/.exec(
                request.headers.authorization ?? "",
            )?.[1];
            if (!token) throw new HttpError(401, "Sign in first.");
            // Queries run as this person: Supabase checks the token, and row level security applies.
            request.db = createDb(config, token);
        });
        accounts.register(accountRoutes);
        accounts.register(adminRoutes, {
            prefix: "/admin/events",
            onChange: upcoming.clear,
        });
    });

    if (telegram) {
        app.register(telegramRoutes, {
            prefix: "/telegram",
            ...telegram,
            onChange: upcoming.clear,
        });
    }

    return app;
}
