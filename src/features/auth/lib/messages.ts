import { routes } from "@/config/routes";

export interface AuthNoticeContent {
  text: string;
  action?: { label: string; href: string };
}

/** Success messages shown after a redirect (?notice=...). Only known keys are shown, never raw query text. */
const notices: Record<string, AuthNoticeContent> = {
  verified: {
    text: "Your email is confirmed and you are signed in. Welcome to Addis Discovery!",
    action: { label: "Browse events", href: routes.events },
  },
  "password-updated": {
    text: "Your password was updated. Sign in with your new password.",
  },
};

/** Error messages shown after a redirect (?error=...). */
const errors: Record<string, string> = {
  callback: "That link is invalid or has expired. Please try again.",
  browser:
    "This link was opened in a different browser from the one you started in. If you were confirming your email, it is confirmed: sign in below. Otherwise, please start again here.",
  oauth: "We could not sign you in with Google. Please try again.",
};

export function getNotice(key: string | undefined): AuthNoticeContent | null {
  return key && Object.hasOwn(notices, key) ? (notices[key] ?? null) : null;
}

export function getErrorMessage(key: string | undefined): string | null {
  return key && Object.hasOwn(errors, key) ? (errors[key] ?? null) : null;
}
