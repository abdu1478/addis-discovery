import { notFound, redirect } from "next/navigation";
import { routes } from "@/config/routes";
import { withNext } from "@/features/auth/lib/redirect";
import { getCurrentUser } from "@/lib/supabase/get-user";
import { isAdmin } from "../queries/is-admin";

/**
 * Call first in every admin page and action. Layouts do not re-run on navigation, so a check there is not enough.
 * Row level security refuses the same people again in the database.
 */
export async function requireAdmin(): Promise<void> {
    if (!(await getCurrentUser()))
        redirect(withNext(routes.signIn, routes.admin));
    if (!(await isAdmin())) notFound();
}
