import { ButtonLink } from "@/components/ui/ButtonLink";
import { accountLinks } from "@/config/navigation";
import { routes } from "@/config/routes";
import { isAdmin } from "@/features/admin/queries/is-admin";
import { getCurrentUser } from "@/lib/supabase/get-user";
import { AccountMenu } from "./AccountMenu";

interface HeaderAccountProps {
  variant: "desktop" | "mobile";
}

/** "Sign in" for visitors; an account menu for signed-in people. Reads the session, so it sits inside <Suspense>. */
export async function HeaderAccount({ variant }: HeaderAccountProps) {
  const user = await getCurrentUser();
  const isMobile = variant === "mobile";

  if (!user) {
    return (
      <ButtonLink href={routes.signIn} variant={isMobile ? "outline" : "ghost"} size="sm" fullWidth={isMobile}>
        Sign in
      </ButtonLink>
    );
  }

  const fullName = typeof user.user_metadata?.full_name === "string" ? user.user_metadata.full_name.trim() : "";
  const name = fullName || user.email || "Your account";
  const initial = name.charAt(0).toUpperCase() || "?";

  // The menu must work while the API is down, just without the Admin link.
  const links = (await isAdmin().catch(() => false)) ? [{ label: "Admin", href: routes.admin }, ...accountLinks] : accountLinks;

  return <AccountMenu variant={variant} name={name} email={user.email ?? null} initial={initial} links={links} />;
}
