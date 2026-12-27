import assert from "node:assert/strict";
import { test } from "node:test";
import { buildApp } from "../src/app.js";
import { createDb } from "../src/db.js";
import { webhookSecret } from "../src/telegram/api.js";

const ID = "00000000-0000-0000-0000-0000000000e1";
const ADMIN = 42;
const TOKEN = "1:bot-token";
const COMPLETE = `Title: Jazz night
Category: Live music
Date: 30 Dec 2099
Time: 7:30 PM
Area: Bole
Venue: Terrace
Price: 350`;

type Call = { url: URL; method: string; body: any };
let updateId = 0;

/** The bot with Telegram and Supabase replaced, and a record of what it asked them for. */
function setup({ adminId = ADMIN, hasKey = true, dbStatus = 200 } = {}) {
    const calls: Call[] = [];
    globalThis.fetch = async (input, init) => {
        const url = new URL(String(input));
        const body = init?.body ? JSON.parse(String(init.body)) : undefined;
        calls.push({ url, method: init?.method ?? "GET", body });
        const isTelegram = url.hostname === "api.telegram.org";
        return new Response(
            JSON.stringify(
                isTelegram
                    ? { ok: true }
                    : { id: ID, status: "draft", ...body },
            ),
            {
                status: isTelegram ? 200 : dbStatus,
                headers: { "content-type": "application/json" },
            },
        );
    };
    const config = {
        supabaseUrl: "http://supabase.test",
        supabaseKey: "publishable",
    };
    const app = buildApp({
        ...config,
        telegram: {
            token: TOKEN,
            adminId,
            db: hasKey
                ? createDb({ ...config, supabaseKey: "secret" })
                : undefined,
        },
    });
    const post = (update: object, secret = webhookSecret(TOKEN)) =>
        app.inject({
            method: "POST",
            url: "/telegram/webhook",
            headers: { "x-telegram-bot-api-secret-token": secret },
            payload: { update_id: ++updateId, ...update },
        });
    return {
        post,
        message: (message: object, from = ADMIN) =>
            post({
                message: {
                    message_id: 1,
                    from: { id: from },
                    chat: { id: from, type: "private" },
                    ...message,
                },
            }),
        toTelegram: () =>
            calls.filter(({ url }) => url.hostname === "api.telegram.org"),
        toDatabase: () =>
            calls.filter(({ url }) => url.hostname === "supabase.test"),
    };
}

const saved = (action = "publish") => ({
    message_id: 7,
    chat: { id: ADMIN, type: "private" },
    text: `Draft: not on the site yet.\n\n${COMPLETE}`,
    reply_markup: {
        inline_keyboard: [
            [{ text: "Approve", callback_data: `${action}:${ID}` }],
        ],
    },
});

test("messages that are not from Telegram are refused", async () => {
    const { post, toDatabase, toTelegram } = setup();
    const response = await post({ message: {} }, "guess");
    assert.equal(response.statusCode, 401);
    assert.equal(toDatabase().length + toTelegram().length, 0);
});

test("strangers and groups are ignored", async () => {
    const { message, toDatabase, toTelegram } = setup();
    await message({ text: COMPLETE }, 99);
    await message({ text: COMPLETE, chat: { id: -5, type: "group" } });
    assert.equal(toDatabase().length + toTelegram().length, 0);
});

test("a stranger cannot press the buttons", async () => {
    const { post, toDatabase } = setup();
    await post({
        callback_query: {
            id: "q",
            from: { id: 99 },
            message: saved(),
            data: `publish:${ID}`,
        },
    });
    assert.equal(toDatabase().length, 0);
});

test("before the admin is set, the bot only tells people their id", async () => {
    const { message, toDatabase, toTelegram } = setup({ adminId: 0 });
    await message({ text: COMPLETE }, 99);
    assert.equal(toDatabase().length, 0);
    assert.match(toTelegram()[0]?.body.text, /id is 99/);
});

test("a complete event is saved as a draft with an Approve button", async () => {
    const { message, toDatabase, toTelegram } = setup();
    await message({ text: COMPLETE });
    const [insert] = toDatabase();
    assert.equal(insert?.method, "POST");
    assert.equal(insert?.body.slug, "jazz-night-2099-12-30");
    assert.equal(insert?.body.status, undefined);
    const [reply] = toTelegram();
    assert.match(reply?.body.text, /^Draft/);
    assert.equal(
        reply?.body.reply_markup.inline_keyboard[0][0].callback_data,
        `publish:${ID}`,
    );
});

test("a photo's caption works like a message", async () => {
    const { message, toDatabase } = setup();
    await message({ caption: COMPLETE });
    assert.equal(toDatabase().length, 1);
});

test("an incomplete event is asked about, then saved from the reply", async () => {
    const { message, toDatabase, toTelegram } = setup();
    await message({ text: COMPLETE.replace("Venue: Terrace\n", "") });
    assert.equal(toDatabase().length, 0);
    const question = toTelegram()[0]?.body;
    assert.equal(question.reply_markup.force_reply, true);

    await message({
        text: "Hilton",
        reply_to_message: { ...saved(), reply_markup: undefined, ...question },
    });
    assert.equal(toDatabase()[0]?.body.venue, "Hilton");
});

test("a reply to a saved event sends only the change", async () => {
    const { message, toDatabase, toTelegram } = setup();
    await message({ text: "Price: free", reply_to_message: saved() });
    assert.match(toTelegram()[0]?.body.text, /^Draft[^]*Price: Free/);
    assert.equal(toTelegram()[1]?.body.message_id, 7);
    assert.match(toTelegram()[1]?.body.text, /^Corrected/);
    await message({
        location: { latitude: 9.01, longitude: 38.77 },
        reply_to_message: saved(),
    });
    const [price, map] = toDatabase();
    assert.equal(price?.method, "PATCH");
    assert.equal(price?.url.searchParams.get("id"), `eq.${ID}`);
    assert.deepEqual(price?.body, { price_etb: 0 });
    assert.deepEqual(map?.body, { lat: 9.01, lng: 38.77 });
});

test("Approve publishes the event and updates the message", async () => {
    const { post, toDatabase, toTelegram } = setup();
    await post({
        callback_query: {
            id: "q",
            from: { id: ADMIN },
            message: saved(),
            data: `publish:${ID}`,
        },
    });
    assert.deepEqual(toDatabase()[0]?.body, { status: "published" });
    const [edit, answer] = toTelegram();
    assert.match(edit?.url.pathname ?? "", /editMessageText$/);
    assert.equal(edit?.body.text, `Live on the site.\n\n${COMPLETE}`);
    assert.match(answer?.url.pathname ?? "", /answerCallbackQuery$/);
});

test("a repeated message is saved once", async () => {
    const { post, toDatabase } = setup();
    const update = {
        update_id: 9000,
        message: {
            message_id: 1,
            from: { id: ADMIN },
            chat: { id: ADMIN, type: "private" },
            text: COMPLETE,
        },
    };
    await post(update);
    await post(update);
    assert.equal(toDatabase().length, 1);
});

test("failures are explained, and Telegram is not asked to repeat", async () => {
    const down = setup({ dbStatus: 500 });
    assert.equal((await down.message({ text: COMPLETE })).statusCode, 200);
    assert.match(down.toTelegram()[0]?.body.text, /database did not answer/);

    const noKey = setup({ hasKey: false });
    await noKey.message({ text: COMPLETE });
    assert.match(noKey.toTelegram()[0]?.body.text, /SUPABASE_SECRET_KEY/);
});
