export type AuthField = "email" | "password" | "confirmPassword";

export interface AuthFormState {
  status: "idle" | "error" | "success";
  /** Lets the UI offer the right next step, for example when the email is already registered. */
  code?: "account-exists";
  /** Form-level message: a failure from Supabase, or the success text. */
  message?: string;
  fieldErrors?: Partial<Record<AuthField, string>>;
  /** Echoed back so the email field keeps its value after a failed submit. */
  email?: string;
}

export const initialAuthState: AuthFormState = { status: "idle" };
