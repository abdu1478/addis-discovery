import assert from "node:assert/strict";
import { test } from "node:test";
import { buildApp } from "../src/app.js";
import { buildSlug } from "../src/events.js";

const ID = "00000000-0000-0000-0000-0000000000e1";
const EVENT = {
    title: "Jazz night",
    category: "music",
    area: "Bole",
    venue: "Terrace",
    starts_at: "2026-12-30T16:30:00.000Z",
};

type Call = { method: string; path: string; authorization: string | null };

/** The API with Supabase replaced by `answer`, and a record of what it asked for. */
function setup(
    answer: (call: Call) => { status?: number; body: unknown },
    limits: { publicLimit?: number; accountLimit?: number } = {},
) {
    const calls: Call[] = [];
    globalThis.fetch = async (input, init) => {
        const url = new URL(String(input));
        const call = {
            method: init?.method ?? "GET",
            path: url.pathname.replace("/rest/v1/", ""),
            authorization: new Headers(init?.headers).get("authorization"),
        };
        calls.push(call);
        const { status = 200, body } = answer(call);
        return new Response(JSON.stringify(body), {
            status,
            headers: { "content-type": "application/json" },
        });
    };
    const app = buildApp({
        supabaseUrl: "http://supabase.test",
        supabaseKey: "publishable",
        ...limits,
    });
    return { app, calls };
}

const asPerson = { authorization: "Bearer person-token" };
const adminRow = [{ user_id: "a" }];

test("health works without the database", async () => {
    const { app, calls } = setup(() => ({ body: [] }));
    assert.equal((await app.inject("/health")).statusCode, 200);
    assert.equal(calls.length, 0);
});

test("public events are read as a visitor, even when a token is sent", async () => {
    const { app, calls } = setup(() => ({ body: [] }));
    const response = await app.inject({ url: "/events", headers: asPerson });
    assert.equal(response.statusCode, 200);
    assert.doesNotMatch(calls[0]?.authorization ?? "", /person-token/);
});

test("an unknown event is a 404", async () => {
    const { app } = setup(() => ({ body: [] }));
    assert.equal((await app.inject("/events/nope")).statusCode, 404);
});

test("private routes need a token, and pass it to the database", async () => {
    const { app, calls } = setup(() => ({ body: [] }));
    for (const url of ["/me", "/favorites", "/favorites/ids", "/admin/events"])
        assert.equal((await app.inject(url)).statusCode, 401, url);
    assert.equal(calls.length, 0);

    await app.inject({ url: "/favorites/ids", headers: asPerson });
    assert.equal(calls[0]?.authorization, "Bearer person-token");
});

test("an expired token is a 401", async () => {
    const { app } = setup(() => ({
        status: 401,
        body: { code: "PGRST303", message: "JWT expired" },
    }));
    const response = await app.inject({ url: "/me", headers: asPerson });
    assert.equal(response.statusCode, 401);
});

test("a normal account cannot reach any admin route", async () => {
    const { app, calls } = setup(() => ({ body: [] }));
    const attempts = [
        { method: "GET", url: "/admin/events" },
        { method: "GET", url: `/admin/events/${ID}` },
        { method: "POST", url: "/admin/events", payload: EVENT },
        { method: "PATCH", url: `/admin/events/${ID}`, payload: EVENT },
        {
            method: "PUT",
            url: `/admin/events/${ID}/status`,
            payload: { status: "published" },
        },
    ] as const;
    for (const attempt of attempts) {
        const response = await app.inject({ ...attempt, headers: asPerson });
        assert.equal(response.statusCode, 403, attempt.url);
    }
    assert.ok(calls.every((call) => call.path === "admins"));
});

test("bad event data is refused before it is saved", async () => {
    const { app, calls } = setup(() => ({ body: adminRow }));
    const bad = [
        { ...EVENT, title: " " },
        { ...EVENT, starts_at: "soon" },
        { ...EVENT, price_etb: -1 },
        { ...EVENT, venue: undefined },
    ];
    for (const payload of bad) {
        const response = await app.inject({
            method: "POST",
            url: "/admin/events",
            headers: asPerson,
            payload,
        });
        assert.equal(response.statusCode, 400, JSON.stringify(payload));
    }
    assert.ok(calls.every((call) => call.path !== "events"));
});

test("a database failure does not leak its details", async () => {
    const { app } = setup(() => ({
        status: 500,
        body: { code: "XX000", message: "secret detail" },
    }));
    const response = await app.inject("/events");
    assert.equal(response.statusCode, 500);
    assert.doesNotMatch(response.body, /secret/);
});

test("links use the title and the Addis Ababa date", () => {
    assert.equal(
        buildSlug("Café & Jazz!", "2026-12-30T22:00:00.000Z"),
        "cafe-jazz-2026-12-31",
    );
    assert.equal(
        buildSlug("የሙዚቃ ምሽት", "2026-12-30T10:00:00.000Z"),
        "event-2026-12-30",
    );
});

test("too many requests from one address are refused, others still work", async () => {
    const { app } = setup(() => ({ body: [] }), { publicLimit: 3 });
    const from = (address: string) =>
        app.inject({
            url: "/events",
            headers: { "cf-connecting-ip": address },
        });
    for (let i = 0; i < 3; i++)
        assert.equal((await from("1.1.1.1")).statusCode, 200);
    assert.equal((await from("1.1.1.1")).statusCode, 429);
    assert.equal((await from("2.2.2.2")).statusCode, 200);
});

test("the account limit counts people, not addresses", async () => {
    const { app } = setup(() => ({ body: [] }), { accountLimit: 2 });
    const as = (token: string) =>
        app.inject({
            url: "/favorites/ids",
            headers: { authorization: `Bearer ${token}` },
        });
    await as("one");
    await as("one");
    assert.equal((await as("one")).statusCode, 429);
    assert.equal((await as("two")).statusCode, 200);
});

test("a rush of visitors shares one query, and an edit refreshes the list", async () => {
    const { app, calls } = setup(({ path }) => ({
        body: path === "admins" ? adminRow : [{ id: ID }],
    }));
    const queries = () =>
        calls.filter((call) => call.path === "events" && call.method === "GET")
            .length;
    await Promise.all(Array.from({ length: 20 }, () => app.inject("/events")));
    assert.equal(queries(), 1);

    const edit = await app.inject({
        method: "PUT",
        url: `/admin/events/${ID}/status`,
        headers: asPerson,
        payload: { status: "published" },
    });
    assert.equal(edit.statusCode, 200, edit.body);
    await app.inject("/events");
    assert.equal(queries(), 2);
});

test("a failed list is not remembered", async () => {
    let isDown = true;
    const { app } = setup(() =>
        isDown
            ? { status: 500, body: { code: "XX000", message: "down" } }
            : { body: [] },
    );
    assert.equal((await app.inject("/events")).statusCode, 500);
    isDown = false;
    assert.equal((await app.inject("/events")).statusCode, 200);
});

test("a huge body is refused", async () => {
    const { app } = setup(() => ({ body: adminRow }));
    const response = await app.inject({
        method: "POST",
        url: "/admin/events",
        headers: asPerson,
        payload: { ...EVENT, description: "x".repeat(70_000) },
    });
    assert.equal(response.statusCode, 413);
});
