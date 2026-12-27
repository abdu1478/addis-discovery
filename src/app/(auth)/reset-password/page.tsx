import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { routes } from "@/config/routes";
import { AuthCard } from "@/features/auth/components/AuthCard";
import { AuthFormSkeleton } from "@/features/auth/components/AuthFormSkeleton";
import { FormAlert } from "@/features/auth/components/FormAlert";
import { ResetPasswordForm } from "@/features/auth/components/ResetPasswordForm";
import { buildPageMetadata } from "@/lib/metadata";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = buildPageMetadata({
  title: "Choose a new password",
  description: "Set a new password for your Addis Discovery account.",
  path: routes.resetPassword,
  noIndex: true,
});

export default function ResetPasswordPage() {
  return (
    <AuthCard title="Choose a new password" description="Pick a strong password you have not used before.">
      <Suspense fallback={<AuthFormSkeleton />}>
        <ResetPasswordContent />
      </Suspense>
    </AuthCard>
  );
}

/** The recovery link signs the person in briefly. No session means the link is missing, used or expired. */
async function ResetPasswordContent() {
  // Reads the visitor's session, so this must render per request, never ahead of time.
  await connection();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <div className="space-y-5">
        <FormAlert tone="error">This reset link is invalid or has expired. Reset links work once and last one hour.</FormAlert>
        <ButtonLink href={routes.forgotPassword} fullWidth>
          Request a new link
        </ButtonLink>
      </div>
    );
  }

  return <ResetPasswordForm />;
}
