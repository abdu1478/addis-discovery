"use server";

import { refresh } from "next/cache";
import { getCurrentUser } from "@/lib/supabase/get-user";
import { createClient } from "@/lib/supabase/server";

export type SetFavoriteResult = "ok" | "signed-out" | "error";

export async function setFavorite(
    eventId: string,
    saved: boolean,
): Promise<SetFavoriteResult> {
    const user = await getCurrentUser();
    if (!user) return "signed-out";

    const favorites = (await createClient()).from("favorites");
    const { error } = saved
        ? await favorites.upsert(
              { user_id: user.id, event_id: eventId },
              { onConflict: "user_id,event_id", ignoreDuplicates: true },
          )
        : await favorites
              .delete()
              .eq("user_id", user.id)
              .eq("event_id", eventId);

    if (error) {
        console.error("[favorites]", error.code, error.message);
        return "error";
    }

    refresh();
    return "ok";
}
