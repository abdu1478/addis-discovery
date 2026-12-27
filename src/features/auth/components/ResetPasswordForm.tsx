"use client";

import { useActionState, useRef } from "react";
import { updatePassword } from "../actions";
import { useFocusOnError } from "../hooks/use-focus-on-error";
import { initialAuthState } from "../types";
import { PASSWORD_HINT } from "../lib/validation";
import { FormAlert } from "./FormAlert";
import { FormField } from "./FormField";
import { SubmitButton } from "./SubmitButton";

export function ResetPasswordForm() {
  const [state, formAction] = useActionState(updatePassword, initialAuthState);
  const formRef = useRef<HTMLFormElement>(null);
  useFocusOnError(formRef, state);

  return (
    <form ref={formRef} action={formAction} noValidate className="space-y-5">
      {state.status === "error" && state.message ? <FormAlert tone="error">{state.message}</FormAlert> : null}

      <FormField
        id="password"
        name="password"
        type="password"
        label="New password"
        autoComplete="new-password"
        required
        minLength={8}
        hint={PASSWORD_HINT}
        error={state.fieldErrors?.password}
      />

      <FormField
        id="confirmPassword"
        name="confirmPassword"
        type="password"
        label="Confirm new password"
        autoComplete="new-password"
        required
        error={state.fieldErrors?.confirmPassword}
      />

      <SubmitButton pendingLabel="Updating password…">Update password</SubmitButton>
    </form>
  );
}
