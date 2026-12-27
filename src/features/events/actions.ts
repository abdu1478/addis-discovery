"use server";

import { refresh } from "next/cache";
import { apiAsUser } from "@/lib/api";
import { getCurrentUser } from "@/lib/supabase/get-user";

export type SetFavoriteResult = "ok" | "signed-out" | "error";

export async function setFavorite(
    eventId: string,
    saved: boolean,
): Promise<SetFavoriteResult> {
    if (!(await getCurrentUser())) return "signed-out";

    try {
        await apiAsUser(`/favorites/${encodeURIComponent(eventId)}`, {
            method: saved ? "PUT" : "DELETE",
        });
    } catch (error) {
        console.error("[favorites]", error);
        return "error";
    }

    refresh();
    return "ok";
}
