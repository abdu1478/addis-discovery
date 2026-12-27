import { createHash, timingSafeEqual } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { FastifyInstance } from "fastify";
import { HttpError } from "../errors.js";
import { insertEvent, updateEvent } from "../event-writes.js";
import { callTelegram, webhookSecret } from "../telegram/api.js";
import {
    applyReply,
    hasPassed,
    merge,
    missingFields,
    readOwnMessage,
    readPost,
    toColumns,
    writeEvent,
    type EventFields,
} from "../telegram/event-text.js";

export interface TelegramConfig {
    token: string;
    /** The one Telegram account the bot obeys. Without it, the bot only tells people their id. */
    adminId?: number;
    /** Supabase with the secret key. Only the bot uses it. */
    db?: SupabaseClient;
}

interface Button {
    text: string;
    callback_data: string;
}

/** The parts of Telegram's messages that the bot reads: https://core.telegram.org/bots/api#message */
interface Message {
    message_id: number;
    from?: { id: number };
    chat: { id: number; type: string };
    text?: string;
    caption?: string;
    location?: { latitude: number; longitude: number };
    media_group_id?: string;
    reply_to_message?: Message;
    reply_markup?: { inline_keyboard?: Button[][] };
}

interface Update {
    update_id: number;
    message?: Message;
    callback_query?: {
        id: string;
        from: { id: number };
        message?: Message;
        data?: string;
    };
}

interface TelegramRoutesOptions extends TelegramConfig {
    /** Called after an event changes, so the public list is fetched again. */
    onChange: () => void;
}

const HELP = `Send or forward me an event, one per message. I save it as a draft, and you approve it.

I look for the title, date, time, area, venue and price. You can also write them out:

Title: Jazz night
Date: 30 Dec 2026
Time: 7:30 PM - 10 PM
Area: Bole
Venue: Ghion Hotel
Price: 350
Details: Doors open at 7.

To correct an event, reply to my message with the line to change. Reply with a location to put it on the map.`;

const BUTTON = /^(publish|unpublish):([0-9a-f-]{36})$/;
const DRAFT = "Draft: not on the site yet.";
const LIVE = "Live on the site.";

const buttonsFor = (id: string, isLive: boolean) => ({
    inline_keyboard: [
        [
            isLive
                ? {
                      text: "Take off the site",
                      callback_data: `unpublish:${id}`,
                  }
                : { text: "Approve", callback_data: `publish:${id}` },
        ],
    ],
});

const digest = (text: string) => createHash("sha256").update(text).digest();

export async function telegramRoutes(
    app: FastifyInstance,
    { token, adminId, db, onChange }: TelegramRoutesOptions,
): Promise<void> {
    const secret = digest(webhookSecret(token));
    /** Telegram repeats a message when the answer is slow, such as while the API wakes up. */
    const seen = new Set<number>();

    const send = (
        chatId: number,
        text: string,
        reply_markup?: Record<string, unknown>,
    ) =>
        callTelegram(token, "sendMessage", {
            chat_id: chatId,
            text,
            reply_markup,
            link_preview_options: { is_disabled: true },
        });

    function database(): SupabaseClient {
        if (!db) throw new HttpError(503, "Set SUPABASE_SECRET_KEY on Render.");
        return db;
    }

    async function onMessage(message: Message): Promise<void> {
        const now = new Date();
        const chatId = message.chat.id;
        const text = (message.text ?? message.caption ?? "").trim();
        if (/^\/(start|help)\b/.test(text)) return send(chatId, HELP);

        const original = message.reply_to_message;
        const before = readOwnMessage(original?.text ?? "", now);
        const { location } = message;

        let event: EventFields;
        if (before && location) {
            const { latitude: lat, longitude: lng } = location;
            event = merge(before, { map: { lat, lng } });
        } else if (before) {
            event = applyReply(text, before, now);
        } else if (text) {
            event = readPost(text, now);
        } else {
            // The other pictures of an album arrive as messages of their own, without text.
            if (message.media_group_id) return;
            return send(chatId, "I can only read text. Send /help for how.");
        }

        const missing = missingFields(event);
        if (missing.length > 0) {
            const lines = missing.map((it) => `${it.label}: ${it.example}`);
            return send(
                chatId,
                `Not saved yet. Reply to this message with what is missing, for example:\n\n${lines.join("\n")}\n\nWhat I have so far:\n\n${writeEvent(event)}`,
                { force_reply: true },
            );
        }

        const note = hasPassed(event, now)
            ? "\nCheck the date: it has already passed."
            : "";
        const show = (id: string, isLive: boolean) =>
            send(
                chatId,
                `${isLive ? LIVE : DRAFT}${note}\n\n${writeEvent(event)}`,
                buttonsFor(id, isLive),
            );

        const button =
            original?.reply_markup?.inline_keyboard?.[0]?.[0]?.callback_data;
        const savedId = BUTTON.exec(button ?? "")?.[2];
        if (!savedId || !before) {
            const saved = await insertEvent(database(), toColumns(event));
            onChange();
            return show(saved.id, false);
        }

        // Send only what changed, so edits made on the admin page are kept.
        const old = toColumns(before);
        const changes = Object.fromEntries(
            Object.entries(toColumns(event)).filter(
                ([column, value]) => value !== old[column],
            ),
        );
        if (Object.keys(changes).length === 0) {
            return send(
                chatId,
                'Nothing changed. Reply with a line such as "Venue: Ghion Hotel" or "Time: 7:30 PM", with AM or PM.',
            );
        }
        const saved = await updateEvent(database(), savedId, changes);
        onChange();
        await show(savedId, saved.status === "published");
        // The old message shows the old details, so take its button away.
        await callTelegram(token, "editMessageText", {
            chat_id: chatId,
            message_id: original?.message_id,
            text: "Corrected. See my newer message.",
        }).catch((failure: unknown) => app.log.error(failure));
    }

    async function onButton(message: Message, data = ""): Promise<void> {
        const [, action, id] = BUTTON.exec(data) ?? [];
        if (!id) return;
        const isLive = action === "publish";
        await updateEvent(database(), id, {
            status: isLive ? "published" : "draft",
        });
        onChange();
        const text = message.text ?? "";
        await callTelegram(token, "editMessageText", {
            chat_id: message.chat.id,
            message_id: message.message_id,
            text: `${isLive ? LIVE : DRAFT}\n\n${text.slice(Math.max(text.search(/^Title:/m), 0))}`,
            reply_markup: buttonsFor(id, isLive),
            link_preview_options: { is_disabled: true },
        });
    }

    app.post<{ Body: Update }>(
        "/webhook",
        {
            // Checked before the body is read.
            onRequest: async (request) => {
                const sent = request.headers["x-telegram-bot-api-secret-token"];
                if (
                    typeof sent !== "string" ||
                    !timingSafeEqual(digest(sent), secret)
                )
                    throw new HttpError(401, "Not allowed.");
            },
        },
        async ({ body, log }) => {
            // Always answer 200: Telegram repeats a message that got an error.
            const { update_id, message, callback_query: press } = body;
            const chat = (message ?? press?.message)?.chat;
            const from = (message ?? press)?.from?.id;
            if (chat?.type !== "private" || seen.has(update_id)) return {};
            seen.add(update_id);
            if (seen.size > 100) seen.delete([...seen][0] as number);

            try {
                if (!adminId) {
                    await send(
                        chat.id,
                        `Your Telegram id is ${from}. If this is your bot, set TELEGRAM_ADMIN_ID to it on Render.`,
                    );
                } else if (from !== adminId) {
                    // Say nothing to strangers.
                } else if (message) {
                    await onMessage(message);
                } else if (press?.message) {
                    await onButton(press.message, press.data);
                }
            } catch (error) {
                log.error(error);
                const reason =
                    error instanceof HttpError
                        ? error.message
                        : "The database did not answer. Try again in a minute.";
                await send(chat.id, `That did not work. ${reason}`).catch(
                    (failure: unknown) => log.error(failure),
                );
            } finally {
                // Stops the loading sign on the button.
                if (press)
                    await callTelegram(token, "answerCallbackQuery", {
                        callback_query_id: press.id,
                    }).catch((failure: unknown) => log.error(failure));
            }
            return {};
        },
    );
}
