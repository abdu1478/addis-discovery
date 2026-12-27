import { cache } from "react";
import { apiAsUser } from "@/lib/api";
import { getCurrentUser } from "@/lib/supabase/get-user";

/** Whether the signed-in person is an admin. Runs once per request. */
export const isAdmin = cache(async (): Promise<boolean> => {
    if (!(await getCurrentUser())) return false;

    return (await apiAsUser<{ isAdmin: boolean }>("/me")).isAdmin;
});
