import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { routes } from "@/config/routes";
import { AuthCard } from "@/features/auth/components/AuthCard";
import { AuthFormSkeleton } from "@/features/auth/components/AuthFormSkeleton";
import { AuthNotice } from "@/features/auth/components/AuthNotice";
import { ForgotPasswordForm } from "@/features/auth/components/ForgotPasswordForm";
import { readAuthParams, type AuthPageProps } from "@/features/auth/lib/search-params";
import { buildPageMetadata } from "@/lib/metadata";

// Utility page with no search value: keep it out of search results.
export const metadata: Metadata = buildPageMetadata({
  title: "Reset your password",
  description: "Enter your email and we will send you a link to reset your Addis Discovery password.",
  path: routes.forgotPassword,
  noIndex: true,
});

export default function ForgotPasswordPage({ searchParams }: AuthPageProps) {
  return (
    <AuthCard
      title="Forgot your password?"
      description="Enter the email you signed up with and we will send you a link to choose a new one."
    >
      <Suspense fallback={<AuthFormSkeleton />}>
        <ForgotPasswordContent searchParams={searchParams} />
      </Suspense>
    </AuthCard>
  );
}

async function ForgotPasswordContent({ searchParams }: AuthPageProps) {
  const { notice, error } = readAuthParams(await searchParams);

  return (
    <>
      <AuthNotice notice={notice} error={error} />
      <ForgotPasswordForm />
      <p className="text-center text-sm text-foreground-muted">
        Remembered it?{" "}
        <Link href={routes.signIn} className="font-semibold text-interactive hover:text-interactive-hover">
          Back to sign in
        </Link>
      </p>
    </>
  );
}
