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
import { SignInForm } from "@/features/auth/components/SignInForm";
import { withNext } from "@/features/auth/lib/redirect";
import { readAuthParams, type AuthPageProps } from "@/features/auth/lib/search-params";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Sign in",
  description: `Sign in to Addis Discovery to save events and manage your listings in ${siteConfig.city}, ${siteConfig.country}.`,
  path: routes.signIn,
});

export default function SignInPage({ searchParams }: AuthPageProps) {
  return (
    <AuthCard title="Welcome back" description={`Sign in to find and save events in ${siteConfig.city}.`}>
      <Suspense fallback={<AuthFormSkeleton />}>
        <SignInContent searchParams={searchParams} />
      </Suspense>
    </AuthCard>
  );
}

async function SignInContent({ searchParams }: AuthPageProps) {
  const { next, notice, error } = readAuthParams(await searchParams);

  return (
    <>
      <AuthNotice notice={notice} error={error} />
      <GoogleButton next={next} />
      <AuthDivider />
      <SignInForm next={next} />
      <p className="text-center text-sm text-foreground-muted">
        New to {siteConfig.name}?{" "}
        <Link href={withNext(routes.signUp, next)} className="font-semibold text-interactive hover:text-interactive-hover">
          Create an account
        </Link>
      </p>
    </>
  );
}
