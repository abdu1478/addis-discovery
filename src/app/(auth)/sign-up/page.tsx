import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { routes } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { AuthCard } from "@/features/auth/components/AuthCard";
import { AuthDivider } from "@/features/auth/components/AuthDivider";
import { AuthFormSkeleton } from "@/features/auth/components/AuthFormSkeleton";
import { AuthNotice } from "@/features/auth/components/AuthNotice";
import { GoogleButton } from "@/features/auth/components/GoogleButton";
import { SignUpForm } from "@/features/auth/components/SignUpForm";
import { withNext } from "@/features/auth/lib/redirect";
import { readAuthParams, type AuthPageProps } from "@/features/auth/lib/search-params";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Create your account",
  description: `Join Addis Discovery to save events, follow organizers and share what is happening in ${siteConfig.city}, ${siteConfig.country}.`,
  path: routes.signUp,
});

export default function SignUpPage({ searchParams }: AuthPageProps) {
  return (
    <AuthCard
      title="Create your account"
      description={`Join ${siteConfig.name} to save events and discover what is on in ${siteConfig.city}.`}
    >
      <Suspense fallback={<AuthFormSkeleton />}>
        <SignUpContent searchParams={searchParams} />
      </Suspense>
    </AuthCard>
  );
}

async function SignUpContent({ searchParams }: AuthPageProps) {
  const { next, notice, error } = readAuthParams(await searchParams);

  return (
    <>
      <AuthNotice notice={notice} error={error} />
      <GoogleButton next={next} label="Sign up with Google" />
      <AuthDivider />
      <SignUpForm next={next} />
      <p className="text-center text-sm text-foreground-muted">
        Already have an account?{" "}
        <Link href={withNext(routes.signIn, next)} className="font-semibold text-interactive hover:text-interactive-hover">
          Sign in
        </Link>
      </p>
    </>
  );
}
