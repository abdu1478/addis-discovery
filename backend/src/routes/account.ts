import type { FastifyInstance } from "fastify";
import { toHttpError } from "../db.js";
import { EVENT_COLUMNS, idParams } from "../events.js";

/** Things about the signed-in person. Row level security limits every query to their own rows. */
export async function accountRoutes(app: FastifyInstance): Promise<void> {
    app.get("/me", async ({ db }) => {
        const { data, error } = await db
            .from("admins")
            .select("user_id")
            .maybeSingle();
        if (error) throw toHttpError(error);
        return { isAdmin: data !== null };
    });

    app.get("/favorites", async ({ db }) => {
        const { data, error } = await db
            .from("events")
            .select(`${EVENT_COLUMNS}, favorites!inner()`)
            .order("starts_at");
        if (error) throw toHttpError(error);
        return data;
    });

    app.get("/favorites/ids", async ({ db }) => {
        const { data, error } = await db.from("favorites").select("event_id");
        if (error) throw toHttpError(error);
        return data.map((row) => row.event_id);
    });

    app.put<{ Params: { id: string } }>(
        "/favorites/:id",
        { schema: { params: idParams } },
        async (request, reply) => {
            // user_id defaults to the signed-in person.
            const { error } = await request.db.from("favorites").upsert(
                { event_id: request.params.id },
                {
                    onConflict: "user_id,event_id",
                    ignoreDuplicates: true,
                },
            );
            if (error) throw toHttpError(error);
            return reply.code(204).send();
        },
    );

    app.delete<{ Params: { id: string } }>(
        "/favorites/:id",
        { schema: { params: idParams } },
        async (request, reply) => {
            const { error } = await request.db
                .from("favorites")
                .delete()
                .eq("event_id", request.params.id);
            if (error) throw toHttpError(error);
            return reply.code(204).send();
        },
    );
}
