"use client";

import Link from "next/link";
import { useActionState, useRef } from "react";
import { routes } from "@/config/routes";
import { signInWithPassword } from "../actions";
import { useFocusOnError } from "../hooks/use-focus-on-error";
import { initialAuthState } from "../types";
import { FormAlert } from "./FormAlert";
import { FormField } from "./FormField";
import { SubmitButton } from "./SubmitButton";

export function SignInForm({ next }: { next: string }) {
    const [state, formAction] = useActionState(
        signInWithPassword,
        initialAuthState,
    );
    const formRef = useRef<HTMLFormElement>(null);
    useFocusOnError(formRef, state);

    return (
        <form
            ref={formRef}
            action={formAction}
            noValidate
            className="space-y-5"
        >
            <input type="hidden" name="next" value={next} />

            {state.status === "error" && state.message ? (
                <FormAlert tone="error">{state.message}</FormAlert>
            ) : null}

            <FormField
                id="email"
                name="email"
                type="email"
                label="Email address"
                autoComplete="email"
                inputMode="email"
                required
                defaultValue={state.email}
                error={state.fieldErrors?.email}
            />

            <FormField
                id="password"
                name="password"
                type="password"
                label="Password"
                autoComplete="current-password"
                required
                showToggle={true}
                error={state.fieldErrors?.password}
            />

            <div className="flex justify-end">
                <Link
                    href={routes.forgotPassword}
                    className="text-interactive hover:text-interactive-hover inline-flex min-h-11 items-center text-sm font-semibold"
                >
                    Forgot password?
                </Link>
            </div>

            <SubmitButton pendingLabel="Signing in…">Sign in</SubmitButton>
        </form>
    );
}
