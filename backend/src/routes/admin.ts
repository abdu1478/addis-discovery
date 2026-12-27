import type { SupabaseClient } from "@supabase/supabase-js";
import type { FastifyInstance } from "fastify";
import { toHttpError } from "../db.js";
import { HttpError } from "../errors.js";
import { ADMIN_COLUMNS, insertEvent, updateEvent } from "../event-writes.js";
import { eventBody, idParams, type EventBody } from "../events.js";

type ById = { Params: { id: string } };

interface AdminRoutesOptions {
    /** Called after an event changes, so the public list is fetched again. */
    onChange: () => void;
}

export async function adminRoutes(
    app: FastifyInstance,
    { onChange }: AdminRoutesOptions,
): Promise<void> {
    // Row level security refuses the same people again in the database.
    app.addHook("preHandler", async ({ db }) => {
        const { data, error } = await db
            .from("admins")
            .select("user_id")
            .maybeSingle();
        if (error) throw toHttpError(error);
        if (!data) throw new HttpError(403, "Only an admin can do this.");
    });

    /** Drafts included, latest date first. */
    app.get("/", async ({ db }) => {
        const { data, error } = await db
            .from("events")
            .select(ADMIN_COLUMNS)
            .order("starts_at", { ascending: false });
        if (error) throw toHttpError(error);
        return data;
    });

    app.get<ById>("/:id", { schema: { params: idParams } }, async (request) => {
        const { data, error } = await request.db
            .from("events")
            .select(ADMIN_COLUMNS)
            .eq("id", request.params.id)
            .maybeSingle();
        if (error) throw toHttpError(error);
        if (!data) throw new HttpError(404, "Event not found.");
        return data;
    });

    /** New events are drafts: the database sets the status. */
    app.post<{ Body: EventBody }>(
        "/",
        { schema: { body: eventBody } },
        async (request, reply) => {
            const data = await insertEvent(request.db, request.body);
            onChange();
            return reply.code(201).send(data);
        },
    );

    async function change(
        db: SupabaseClient,
        id: string,
        columns: Record<string, unknown>,
    ) {
        const data = await updateEvent(db, id, columns);
        onChange();
        return data;
    }

    /** Changes the details. The link and status stay as they are. */
    app.patch<ById & { Body: Partial<EventBody> }>(
        "/:id",
        {
            schema: {
                params: idParams,
                body: { ...eventBody, required: [], minProperties: 1 },
            },
        },
        (request) => change(request.db, request.params.id, request.body),
    );

    /** Approves an event, or takes it off the site. */
    app.put<ById & { Body: { status: string } }>(
        "/:id/status",
        {
            schema: {
                params: idParams,
                body: {
                    type: "object",
                    required: ["status"],
                    properties: {
                        status: { enum: ["draft", "published"] },
                    },
                },
            },
        },
        (request) =>
            change(request.db, request.params.id, {
                status: request.body.status,
            }),
    );
}
