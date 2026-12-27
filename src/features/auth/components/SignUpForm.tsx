"use client";

import Link from "next/link";
import { useActionState, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { routes } from "@/config/routes";
import { signUpWithPassword } from "../actions";
import { useFocusOnError } from "../hooks/use-focus-on-error";
import { initialAuthState } from "../types";
import { withNext } from "../lib/redirect";
import { PASSWORD_HINT } from "../lib/validation";
import { FormAlert } from "./FormAlert";
import { FormField } from "./FormField";
import { SubmitButton } from "./SubmitButton";

/** Remounting the inner form (new key) returns it to a clean state, for "Use a different email". */
export function SignUpForm({ next }: { next: string }) {
    const [attempt, setAttempt] = useState(0);
    return (
        <SignUpFormInner
            key={attempt}
            next={next}
            onReset={() => setAttempt((count) => count + 1)}
        />
    );
}

function SignUpFormInner({
    next,
    onReset,
}: {
    next: string;
    onReset: () => void;
}) {
    const [state, formAction] = useActionState(
        signUpWithPassword,
        initialAuthState,
    );
    const formRef = useRef<HTMLFormElement>(null);
    useFocusOnError(formRef, state);

    if (state.status === "success") {
        return (
            <div className="space-y-4">
                <FormAlert tone="success">{state.message}</FormAlert>
                <p className="text-foreground-muted text-sm">
                    Did not get it? Check your spam folder, or{" "}
                    <Link
                        href={routes.signIn}
                        className="text-interactive hover:text-interactive-hover font-semibold"
                    >
                        go to sign in
                    </Link>
                    .
                </p>
                <Button
                    type="button"
                    variant="outline"
                    fullWidth
                    onClick={onReset}
                >
                    Use a different email
                </Button>
            </div>
        );
    }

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

            {state.code === "account-exists" ? (
                <p className="text-foreground-muted text-sm">
                    <Link
                        href={withNext(routes.signIn, next)}
                        className="text-interactive hover:text-interactive-hover font-semibold"
                    >
                        Sign in
                    </Link>{" "}
                    or{" "}
                    <Link
                        href={routes.forgotPassword}
                        className="text-interactive hover:text-interactive-hover font-semibold"
                    >
                        reset your password
                    </Link>
                    .
                </p>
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
                autoComplete="new-password"
                required
                showToggle={true}
                minLength={8}
                hint={PASSWORD_HINT}
                error={state.fieldErrors?.password}
            />

            <FormField
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                label="Confirm password"
                autoComplete="new-password"
                required
                showToggle={false}
                error={state.fieldErrors?.confirmPassword}
            />

            <p className="text-foreground-muted text-sm">
                By creating an account you agree to our{" "}
                <Link
                    href={routes.terms}
                    className="text-interactive hover:text-interactive-hover font-semibold"
                >
                    Terms
                </Link>{" "}
                and{" "}
                <Link
                    href={routes.privacy}
                    className="text-interactive hover:text-interactive-hover font-semibold"
                >
                    Privacy Policy
                </Link>
                .
            </p>

            <SubmitButton pendingLabel="Creating account…">
                Create account
            </SubmitButton>
        </form>
    );
}
