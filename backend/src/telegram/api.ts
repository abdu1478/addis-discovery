import { createHmac } from "node:crypto";

const TIMEOUT_MS = 10_000;

export async function callTelegram(
    token: string,
    method: string,
    params: Record<string, unknown>,
): Promise<void> {
    const response = await fetch(
        `https://api.telegram.org/bot${token}/${method}`,
        {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(params),
            signal: AbortSignal.timeout(TIMEOUT_MS),
        },
    );
    if (response.ok) return;
    const { description } = (await response.json().catch(() => ({}))) as {
        description?: string;
    };
    throw new Error(
        `Telegram ${method}: ${response.status} ${description ?? ""}`,
    );
}

/** Telegram sends this back with every message, which proves the message is from Telegram. */
export function webhookSecret(token: string): string {
    return createHmac("sha256", token).update("webhook").digest("hex");
}

export function connectWebhook(token: string, url: string): Promise<void> {
    return callTelegram(token, "setWebhook", {
        url,
        secret_token: webhookSecret(token),
        allowed_updates: ["message", "callback_query"],
    });
}
