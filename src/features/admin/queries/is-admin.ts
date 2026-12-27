import { cache } from "react";
import { getCurrentUser } from "@/lib/supabase/get-user";
import { createClient } from "@/lib/supabase/server";

/** Whether the signed-in person is in the `admins` table. Runs once per request. */
export const isAdmin = cache(async (): Promise<boolean> => {
    const user = await getCurrentUser();
    if (!user) return false;

    const { data, error } = await (
        await createClient()
    )
        .from("admins")
        .select("user_id")
        .eq("user_id", user.id)
        .maybeSingle();
    if (error) console.error("[admin]", error.code, error.message);

    return Boolean(data);
});
