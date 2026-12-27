"use server";

import type { AuthError } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { routes } from "@/config/routes";
import { createClient } from "@/lib/supabase/server";
import type { AuthField, AuthFormState } from "./types";
import { buildCallbackUrl, safeRedirectPath } from "./lib/redirect";
import { getRequestOrigin } from "./lib/site-url";
import {
  normalizeEmail,
  readString,
  validateEmail,
  validatePassword,
  validatePasswordMatch,
} from "./lib/validation";

type FieldErrors = Partial<Record<AuthField, string>>;

const GENERIC_ERROR = "Something went wrong on our side. Please try again.";

function mapAuthError(error: AuthError): string {
  switch (error.code) {
    case "invalid_credentials":
      return "Incorrect email or password.";
    case "email_not_confirmed":
      return "Please confirm your email first. Check your inbox for the confirmation link.";
    case "over_request_rate_limit":
    case "over_sms_send_rate_limit":
      return "Too many attempts. Please wait a few minutes and try again.";
    case "over_email_send_rate_limit":
      return "We cannot send more emails right now. Try again in an hour, or continue with Google.";
    case "email_address_not_authorized":
      console.error("[auth]", error.code, "Supabase only emails the project's team until custom SMTP is set up.");
      return "We cannot send email to this address yet. Please continue with Google instead.";
    case "email_address_invalid":
    case "validation_failed":
      return "Enter a valid email address, like name@example.com.";
    case "signup_disabled":
    case "email_provider_disabled":
      return "Signing up by email is switched off right now. Please continue with Google instead.";
    case "weak_password":
      return "That password is too easy to guess. Try a longer one with a mix of characters.";
    case "same_password":
      return "Choose a password that is different from your current one.";
    case "user_already_exists":
    case "email_exists":
      return "An account with this email already exists. Try signing in instead.";
    case "user_banned":
      return "This account is unavailable. Contact us if you think this is a mistake.";
    default:
      console.error("[auth]", error.code, error.message);
      return error.status === 429 ? "Too many attempts. Please wait a few minutes and try again." : GENERIC_ERROR;
  }
}

function hasErrors(errors: FieldErrors): boolean {
  return Object.keys(errors).length > 0;
}

export async function signInWithPassword(
  _previous: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const email = normalizeEmail(readString(formData, "email"));
  const password = readString(formData, "password");
  const next = safeRedirectPath(readString(formData, "next"));

  const fieldErrors: FieldErrors = {};
  const emailError = validateEmail(email);
  if (emailError) fieldErrors.email = emailError;
  if (!password) fieldErrors.password = "Enter your password.";
  if (hasErrors(fieldErrors)) return { status: "error", fieldErrors, email };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { status: "error", message: mapAuthError(error), email };

  revalidatePath("/", "layout");
  redirect(next); // redirect() throws, so it must stay outside any try/catch
}

export async function signUpWithPassword(
  _previous: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const email = normalizeEmail(readString(formData, "email"));
  const password = readString(formData, "password");
  const confirmation = readString(formData, "confirmPassword");
  const next = safeRedirectPath(readString(formData, "next"));

  const fieldErrors: FieldErrors = {};
  const emailError = validateEmail(email);
  const passwordError = validatePassword(password);
  const matchError = passwordError ? null : validatePasswordMatch(password, confirmation);
  if (emailError) fieldErrors.email = emailError;
  if (passwordError) fieldErrors.password = passwordError;
  if (matchError) fieldErrors.confirmPassword = matchError;
  if (hasErrors(fieldErrors)) return { status: "error", fieldErrors, email };

  const origin = await getRequestOrigin();
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { emailRedirectTo: buildCallbackUrl(origin, `${routes.signIn}?notice=verified`) },
  });
  if (error) return { status: "error", message: mapAuthError(error), email };

  if (process.env.NODE_ENV === "development") {
    // Development only, and never logs the email or password: helps see what Supabase actually did.
    console.log("[auth] signUp result", {
      userCreated: Boolean(data.user),
      identities: data.user?.identities?.length,
      hasSession: Boolean(data.session),
    });
  }

  // With "Confirm email" on, Supabase answers "success" for an address that is already registered
  // (for example through Google) but creates nothing and sends no email. Its tell is an empty identities list.
  if (data.user && data.user.identities?.length === 0) {
    return {
      status: "error",
      code: "account-exists",
      email,
      message:
        "An account with this email already exists. If you signed up with Google, continue with Google. Otherwise sign in, or reset your password.",
    };
  }

  // Email confirmation switched off in Supabase: the user already has a session.
  if (data.session) {
    revalidatePath("/", "layout");
    redirect(next);
  }

  return {
    status: "success",
    email,
    message: `Check your email. We sent a confirmation link to ${email}. It can take a minute, and may land in your spam folder.`,
  };
}

export async function requestPasswordReset(
  _previous: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const email = normalizeEmail(readString(formData, "email"));
  const emailError = validateEmail(email);
  if (emailError) return { status: "error", fieldErrors: { email: emailError }, email };

  const origin = await getRequestOrigin();
  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: buildCallbackUrl(origin, routes.resetPassword),
  });
  if (error) return { status: "error", message: mapAuthError(error), email };

  return {
    status: "success",
    email,
    message: `If an account exists for ${email}, a reset link is on its way. It expires in one hour, so check your inbox (and spam folder).`,
  };
}

export async function updatePassword(
  _previous: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const password = readString(formData, "password");
  const confirmation = readString(formData, "confirmPassword");

  const fieldErrors: FieldErrors = {};
  const passwordError = validatePassword(password);
  const matchError = passwordError ? null : validatePasswordMatch(password, confirmation);
  if (passwordError) fieldErrors.password = passwordError;
  if (matchError) fieldErrors.confirmPassword = matchError;
  if (hasErrors(fieldErrors)) return { status: "error", fieldErrors };

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { status: "error", message: "Your reset link has expired. Please request a new one." };
  }

  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { status: "error", message: mapAuthError(error) };

  // End the recovery session so the person signs in again with the new password.
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect(`${routes.signIn}?notice=password-updated`);
}

/** Starts Google sign-in (PKCE). The Google client secret lives only in the Supabase dashboard. */
export async function signInWithGoogle(formData: FormData): Promise<void> {
  const next = safeRedirectPath(readString(formData, "next"));
  const origin = await getRequestOrigin();
  const supabase = await createClient();

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: buildCallbackUrl(origin, next) },
  });

  if (error || !data.url) {
    if (error) console.error("[auth] google", error.code, error.message);
    redirect(`${routes.signIn}?error=oauth`);
  }
  redirect(data.url);
}

export async function signOut(): Promise<void> {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect(routes.home);
}
